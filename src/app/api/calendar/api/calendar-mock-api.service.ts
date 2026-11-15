import { Injectable, inject, signal } from '@angular/core';
import { MS_IN_DAY, MS_IN_HOUR, MS_IN_MINUTE, startOfDay } from '@tectra-ng/utils/date';
import { Observable } from 'rxjs';
import { MockBackendService, notFoundError, validationError } from '@moss-api/shared/http';
import { CalendarApiService } from './calendar-api.service';
import { MEETING_ATTENDEES, createMeetingsFixtures } from '../data/calendar-fixtures.data';
import {
  MEETING_FIRST_SLOT_HOUR,
  MEETING_SLOT_MINUTES,
  MEETING_SLOTS_PER_DAY,
} from '../data/calendar.data';
import {
  Meeting,
  MeetingAttendee,
  MeetingDraft,
  MeetingSlot,
  MeetingsQuery,
} from '../dto/meeting.dto';
import { MeetingStatus } from '../dto/meeting-status.enum';

@Injectable({ providedIn: 'root' })
export class CalendarMockApiService extends CalendarApiService {
  private mockBackendService = inject(MockBackendService);
  private readonly meetings = signal<Meeting[]>(createMeetingsFixtures(Date.now()));

  listMeetings(query: MeetingsQuery): Observable<Meeting[]> {
    return this.mockBackendService.respond(() => {
      const from = startOfDay(query.from).getTime();
      const to = startOfDay(query.to).getTime() + MS_IN_DAY;
      return this.visibleMeetings()
        .filter((meeting) => {
          const start = Date.parse(meeting.startsAt);
          return start >= from && start < to && (!query.type || meeting.type === query.type);
        })
        .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
    });
  }

  getNextMeeting(): Observable<Meeting | null> {
    return this.mockBackendService.respond(() => {
      const now = Date.now();
      return (
        this.visibleMeetings()
          .filter(
            (meeting) =>
              meeting.status === MeetingStatus.Scheduled && Date.parse(meeting.startsAt) > now,
          )
          .sort((a, b) => a.startsAt.localeCompare(b.startsAt))[0] ?? null
      );
    });
  }

  listMeetingSlots(day: string): Observable<MeetingSlot[]> {
    return this.mockBackendService.respond(() => {
      const start = startOfDay(day).getTime() + MEETING_FIRST_SLOT_HOUR * MS_IN_HOUR;
      const length = MEETING_SLOT_MINUTES * MS_IN_MINUTE;
      const dayNumber = Math.floor(start / MS_IN_DAY);
      return Array.from({ length: MEETING_SLOTS_PER_DAY }, (_, index) => {
        const slotStart = start + index * length;
        return {
          startsAt: new Date(slotStart).toISOString(),
          busy:
            slotStart < Date.now() ||
            (dayNumber * 7 + index * 5) % 6 === 0 ||
            this.isTaken(slotStart, slotStart + length),
        };
      });
    });
  }

  listMeetingAttendees(): Observable<MeetingAttendee[]> {
    return this.mockBackendService.respond(() => [...MEETING_ATTENDEES]);
  }

  createMeeting(draft: MeetingDraft): Observable<Meeting> {
    return this.mockBackendService.respond(() => {
      const title = draft.title.trim();
      const start = Date.parse(draft.startsAt);
      const end = start + MEETING_SLOT_MINUTES * MS_IN_MINUTE;
      const attendees = MEETING_ATTENDEES.filter((attendee) =>
        draft.attendeeIds.includes(attendee.id),
      );
      if (!title) {
        throw validationError({ title: 'required' });
      }
      if (Number.isNaN(start) || start < Date.now()) {
        throw validationError({ startsAt: 'invalid' });
      }
      if (this.isTaken(start, end)) {
        throw validationError({ startsAt: 'taken' });
      }
      if (!attendees.length) {
        throw validationError({ attendeeIds: 'required' });
      }
      const meeting: Meeting = {
        id: this.mockBackendService.nextId('meeting'),
        title,
        type: draft.type,
        status: MeetingStatus.Scheduled,
        startsAt: new Date(start).toISOString(),
        endsAt: new Date(end).toISOString(),
        attendees,
        notes: draft.notes.trim(),
        createdAt: this.mockBackendService.now(),
      };
      this.meetings.update((meetings) => [...meetings, meeting]);
      return meeting;
    });
  }

  cancelMeeting(id: string): Observable<Meeting> {
    return this.mockBackendService.respond(() => {
      const current = this.meetings().find((meeting) => meeting.id === id);
      if (!current) {
        throw notFoundError();
      }
      const meeting: Meeting = { ...current, status: MeetingStatus.Cancelled };
      this.meetings.update((meetings) => meetings.map((item) => (item.id === id ? meeting : item)));
      return meeting;
    });
  }

  private visibleMeetings(): readonly Meeting[] {
    return this.mockBackendService.visibleRows(this.meetings());
  }

  private isTaken(start: number, end: number): boolean {
    return this.visibleMeetings().some(
      (meeting) =>
        meeting.status === MeetingStatus.Scheduled &&
        Date.parse(meeting.startsAt) < end &&
        Date.parse(meeting.endsAt) > start,
    );
  }
}
