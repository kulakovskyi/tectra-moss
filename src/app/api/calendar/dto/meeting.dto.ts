import { MeetingStatus } from './meeting-status.enum';
import { MeetingType } from './meeting-type.enum';

export interface MeetingAttendee {
  id: string;
  name: string;
  company: string | null;
}

export interface Meeting {
  id: string;
  title: string;
  type: MeetingType;
  status: MeetingStatus;
  startsAt: string;
  endsAt: string;
  attendees: MeetingAttendee[];
  notes: string;
  createdAt: string;
}

export interface MeetingDraft {
  title: string;
  type: MeetingType;
  startsAt: string;
  attendeeIds: string[];
  notes: string;
}

export interface MeetingsQuery {
  from: string;
  to: string;
  type: MeetingType | null;
}

export interface MeetingSlot {
  startsAt: string;
  busy: boolean;
}
