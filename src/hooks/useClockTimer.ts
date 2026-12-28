import { useEffect, useState } from 'react';

export type ClockStatus = 'clocked_in' | 'on_break' | 'clocked_out';

function pad(n: number): string {
  return String(Math.floor(n)).padStart(2, '0');
}

export function formatDuration(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

/**
 * Interactive timer used in the hero product showcase so visitors can test
 * clock-in, break, and clock-out flows directly on the landing page.
 */
export function useClockTimer(initialSeconds = 4 * 3600 + 18 * 60 + 42) {
  const [status, setStatus] = useState<ClockStatus>('clocked_in');
  const [elapsedSeconds, setElapsedSeconds] = useState(initialSeconds);

  useEffect(() => {
    if (status !== 'clocked_in') return undefined;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [status]);

  const clockIn = () => setStatus('clocked_in');
  const takeBreak = () => setStatus('on_break');
  const clockOut = () => setStatus('clocked_out');
  const reset = () => {
    setElapsedSeconds(initialSeconds);
    setStatus('clocked_in');
  };

  return {
    status,
    elapsedSeconds,
    formattedTime: formatDuration(elapsedSeconds),
    clockIn,
    takeBreak,
    clockOut,
    reset,
  };
}
