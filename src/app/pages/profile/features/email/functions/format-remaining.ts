import { MS_IN_SECOND, SECONDS_IN_MINUTE } from '@tectra-ng/utils/date';

export function formatRemaining(ms: number): string {
  const totalSeconds = Math.ceil(ms / MS_IN_SECOND);
  const minutes = Math.floor(totalSeconds / SECONDS_IN_MINUTE);
  const seconds = totalSeconds % SECONDS_IN_MINUTE;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}
