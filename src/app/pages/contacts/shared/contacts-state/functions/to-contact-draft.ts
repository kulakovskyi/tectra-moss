import { Contact, ContactDraft } from '@moss-api/contacts';

export function toContactDraft(contact: Contact, patch: Partial<ContactDraft> = {}): ContactDraft {
  return {
    name: contact.name,
    email: contact.email,
    phone: contact.phone,
    company: contact.company,
    jobTitle: contact.jobTitle,
    status: contact.status,
    ownerId: contact.owner.id,
    ...patch,
  };
}
