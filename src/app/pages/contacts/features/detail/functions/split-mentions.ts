import { MentionSegment } from '../types/mention-segment.interface';

export function splitMentions(text: string, names: readonly string[]): MentionSegment[] {
  const tokens = names.map((name) => `@${name}`).filter((token) => text.includes(token));
  if (!tokens.length) {
    return [{ text, mention: false }];
  }
  const pattern = new RegExp(`(${tokens.map(escapeRegExp).join('|')})`, 'g');
  return text
    .split(pattern)
    .filter((part) => part)
    .map((part) => ({ text: part, mention: tokens.includes(part) }));
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
