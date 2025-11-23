import { useEffect, useRef, useState } from 'react';

interface FaceDetectionProps {
  isActive: boolean;
  onFaceDetected: (isLooking: boolean) => void;
}

export default function FaceDetection({ isActive, onFaceDetected }: FaceDetectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isWebcamActive, setIsWebcamActive] = useState(false);
  const [error, setError] = useState<string>('');
  const [detectionStatus, setDetectionStatus] = useState<string>('Initializing...');
  const detectionIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastBrightnessRef = useRef<number>(0);

  // Start/stop webcam based on isActive
  useEffect(() => {
    if (isActive) {
      startWebcam();
    } else {
      stopWebcam();
    }

    return () => {
      stopWebcam();
    };
  }, [isActive]);

  const startWebcam = async () => {
    try {
      setError('');
      setDetectionStatus('Requesting camera access...');

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: 'user',
        },
      });

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current?.play();
          setDetectionStatus('Camera ready!');
          setIsWebcamActive(true);
          startDetection();
        };
      }

      setStream(mediaStream);
    } catch (err: any) {
      console.error('Error accessing webcam:', err);
      setError(err.message || 'Camera access denied');
      setDetectionStatus('Camera access denied - assuming you\'re looking');
      // Fallback: assume user is looking if camera fails
      onFaceDetected(true);
    }
  };

  const stopWebcam = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }

    if (detectionIntervalRef.current) {
      clearInterval(detectionIntervalRef.current);
      detectionIntervalRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setIsWebcamActive(false);
    setDetectionStatus('');
  };

  const startDetection = () => {
    if (detectionIntervalRef.current) {
      clearInterval(detectionIntervalRef.current);
    }

    // Run detection every 500ms for faster response
    detectionIntervalRef.current = setInterval(() => {
      detectFace();
    }, 500);
  };

  const detectFace = () => {
    if (!videoRef.current || !canvasRef.current || videoRef.current.readyState !== 4) {
      return;
    }

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    try {
      // Set canvas size to match video
      if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }

      if (canvas.width === 0 || canvas.height === 0) {
        setDetectionStatus('Waiting for video...');
        return;
      }

      // Draw video frame to canvas
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Use multiple detection regions for better accuracy
      const width = canvas.width;
      const height = canvas.height;

      // Check center region (face likely to be here)
      const centerRegion = ctx.getImageData(
        width * 0.25,
        height * 0.25,
        width * 0.5,
        height * 0.5
      );

      // Calculate brightness and variation
      let totalBrightness = 0;
      let minBrightness = 255;
      let maxBrightness = 0;
      const pixels = centerRegion.data;

      for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const brightness = (r + g + b) / 3;

        totalBrightness += brightness;
        minBrightness = Math.min(minBrightness, brightness);
        maxBrightness = Math.max(maxBrightness, brightness);
      }

      const avgBrightness = totalBrightness / (pixels.length / 4);
      const variation = maxBrightness - minBrightness;

      // Face detection logic - STRICTER for better detection
      // When you look away, brightness drops significantly or variation drops

      const hasReasonableBrightness = avgBrightness > 40 && avgBrightness < 230;
      const hasGoodVariation = variation > 50; // Need significant contrast (face features)

      lastBrightnessRef.current = avgBrightness;

      // Must have BOTH good brightness AND variation to count as looking
      const isLooking = hasReasonableBrightness && hasGoodVariation;

      // Visual feedback
      ctx.strokeStyle = isLooking ? '#00FF00' : '#FF0000';
      ctx.lineWidth = 5;
      ctx.strokeRect(
        width * 0.25,
        height * 0.25,
        width * 0.5,
        height * 0.5
      );

      // Status text
      ctx.fillStyle = isLooking ? '#00FF00' : '#FF0000';
      ctx.font = 'bold 24px Arial';
      ctx.shadowColor = 'black';
      ctx.shadowBlur = 4;
      const statusText = isLooking ? '✓ FACE DETECTED' : '✗ LOOK AT CAMERA';
      ctx.fillText(statusText, 10, 40);

      // Debug info - MORE VISIBLE
      ctx.font = 'bold 16px Arial';
      ctx.fillStyle = '#FFFF00';
      ctx.shadowColor = 'black';
      ctx.shadowBlur = 3;
      ctx.fillText(`Brightness: ${Math.round(avgBrightness)} (need 40-230)`, 10, height - 60);
      ctx.fillText(`Variation: ${Math.round(variation)} (need >50)`, 10, height - 35);
      ctx.fillText(`Status: ${isLooking ? 'LOOKING ✓' : 'NOT LOOKING ✗'}`, 10, height - 10);

      const statusMsg = isLooking
        ? `Face detected ✓ (B:${Math.round(avgBrightness)} V:${Math.round(variation)})`
        : `NOT LOOKING ✗ (B:${Math.round(avgBrightness)} V:${Math.round(variation)})`;

      setDetectionStatus(statusMsg);
      onFaceDetected(isLooking);

    } catch (error) {
      console.error('Detection error:', error);
      setDetectionStatus('Detection error - assuming looking');
      // On error, assume they're looking to avoid false alarms
      onFaceDetected(true);
    }
  };

  return (
    <div className="relative">
      {/* Hidden video element for face detection */}
      <video
        ref={videoRef}
        className="hidden"
        playsInline
        muted
        autoPlay
      />

      {/* Visual feedback - show when active */}
      {isActive && (
        <div className="fixed top-4 right-4 z-50">
          <div className="bg-white rounded-lg shadow-2xl p-3 border-4 border-cyan-500">
            {error ? (
              <div className="text-red-600 font-bold text-sm p-2">
                ⚠️ {error}
              </div>
            ) : (
              <>
                <canvas
                  ref={canvasRef}
                  className="w-48 h-36 rounded bg-black"
                />
                <p className="text-xs text-center mt-2 font-bold text-gray-700">
                  {detectionStatus}
                </p>
                {!isWebcamActive && (
                  <p className="text-xs text-center text-red-600 font-bold mt-1">
                    📹 Allow camera access!
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
