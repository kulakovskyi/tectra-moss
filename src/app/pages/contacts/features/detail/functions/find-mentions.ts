import { TxMentionItem } from '@tectra-ng/ui/mention-textarea';

export function findMentions(text: string, people: readonly TxMentionItem[]): string[] {
  return people.filter((person) => text.includes(`@${person.label}`)).map((person) => person.value);
}
