import { useEffect, useState } from 'react';

interface SpeechBubbleProps {
  message: string;
  isAngry?: boolean;
  isLooking?: boolean;
}

export default function SpeechBubble({ message, isAngry = false, isLooking = true }: SpeechBubbleProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, [message]);

  return (
    <div
      className={`relative mb-4 transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
      }`}
    >
      <div
        className={`relative p-4 rounded-2xl shadow-lg ${
          !isLooking
            ? 'bg-red-500 text-white border-4 border-red-700 animate-pulse'
            : isAngry
            ? 'bg-orange-100 text-orange-900 border-2 border-orange-500'
            : 'bg-blue-100 text-blue-900 border-2 border-blue-500'
        }`}
      >
        {/* Speech bubble text */}
        <p className={`text-center font-bold ${
          !isLooking ? 'text-lg md:text-xl' : 'text-base md:text-lg'
        }`}>
          {message}
        </p>

        {/* Speech bubble tail pointing down to character */}
        <div
          className={`absolute left-1/2 -translate-x-1/2 -bottom-3 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent ${
            !isLooking
              ? 'border-t-[15px] border-t-red-700'
              : isAngry
              ? 'border-t-[15px] border-t-orange-500'
              : 'border-t-[15px] border-t-blue-500'
          }`}
        />

        {/* Extra emphasis when not looking */}
        {!isLooking && (
          <div className="absolute -top-2 -right-2 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold animate-bounce">
            👀 LOOK!
          </div>
        )}
      </div>

      {/* Animated dots when angry */}
      {isAngry && isLooking && (
        <div className="absolute -right-8 top-1/2 -translate-y-1/2 flex flex-col gap-1">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '100ms' }} />
          <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '200ms' }} />
        </div>
      )}
    </div>
  );
}
