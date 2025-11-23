/**
 * API Client for Backend Integration
 * Handles all communication with the AI & Voice backend
 */

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000';

// Types
export interface AlarmTriggerRequest {
  snooze_count: number;
  user_id?: string;
  wake_up_time?: string;
}

export interface AlarmTriggerResponse {
  audio_url: string;
  message: string;
  snooze_count: number;
  level: string;
}

export interface SnoozeRequest {
  excuse: string;
  snooze_count: number;
  user_id?: string;
  transcribed_audio?: string;
}

export interface SnoozeResponse {
  analysis: {
    legitimacy_score?: number;
    analysis?: string;
    recommended_intensity?: string;
  };
  roast: string;
  audio_url: string;
  snooze_count: number;
  level: string;
  sentiment?: any;
}

/**
 * Trigger alarm (initial or after snooze)
 */
export async function triggerAlarm(request: AlarmTriggerRequest): Promise<AlarmTriggerResponse> {
  const response = await fetch(`${BACKEND_URL}/alarm/trigger`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`Failed to trigger alarm: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Handle snooze event with excuse
 */
export async function handleSnooze(request: SnoozeRequest): Promise<SnoozeResponse> {
  const response = await fetch(`${BACKEND_URL}/snooze`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`Failed to handle snooze: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Analyze excuse without triggering alarm
 */
export async function analyzeExcuse(
  excuse: string,
  snoozeCount: number,
  userId?: string
): Promise<SnoozeResponse> {
  const response = await fetch(`${BACKEND_URL}/excuse/analyze`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      excuse,
      snooze_count: snoozeCount,
      user_id: userId,
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to analyze excuse: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Get audio file URL
 */
export function getAudioUrl(filename: string): string {
  // Remove leading slash if present
  const cleanFilename = filename.startsWith('/') ? filename.substring(1) : filename;
  return `${BACKEND_URL}/${cleanFilename}`;
}

/**
 * Health check for backend
 */
export async function checkBackendHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${BACKEND_URL}/health`);
    return response.ok;
  } catch (error) {
    return false;
  }
}
