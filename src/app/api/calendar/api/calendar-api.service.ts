import { Observable } from 'rxjs';
import {
  Meeting,
  MeetingAttendee,
  MeetingDraft,
  MeetingSlot,
  MeetingsQuery,
} from '../dto/meeting.dto';

export abstract class CalendarApiService {
  abstract listMeetings(query: MeetingsQuery): Observable<Meeting[]>;
  abstract getNextMeeting(): Observable<Meeting | null>;
  abstract listMeetingSlots(day: string): Observable<MeetingSlot[]>;
  abstract listMeetingAttendees(): Observable<MeetingAttendee[]>;
  abstract createMeeting(draft: MeetingDraft): Observable<Meeting>;
  abstract cancelMeeting(id: string): Observable<Meeting>;
}
