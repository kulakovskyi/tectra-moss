import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { CalendarApiService } from './calendar-api.service';
import {
  Meeting,
  MeetingAttendee,
  MeetingDraft,
  MeetingSlot,
  MeetingsQuery,
} from '../dto/meeting.dto';

@Injectable({ providedIn: 'root' })
export class CalendarHttpApiService extends CalendarApiService {
  private httpClient = inject(HttpClient);
  private route = 'calendar';

  listMeetings(query: MeetingsQuery): Observable<Meeting[]> {
    return this.httpClient
      .get<Meeting[]>(`${this.route}/meetings`, { params: buildHttpParams(query) })
      .pipe(retryHttpReads());
  }

  getNextMeeting(): Observable<Meeting | null> {
    return this.httpClient
      .get<Meeting | null>(`${this.route}/meetings/next`)
      .pipe(retryHttpReads());
  }

  listMeetingSlots(day: string): Observable<MeetingSlot[]> {
    return this.httpClient
      .get<MeetingSlot[]>(`${this.route}/slots`, { params: buildHttpParams({ day }) })
      .pipe(retryHttpReads());
  }

  listMeetingAttendees(): Observable<MeetingAttendee[]> {
    return this.httpClient.get<MeetingAttendee[]>(`${this.route}/attendees`).pipe(retryHttpReads());
  }

  createMeeting(draft: MeetingDraft): Observable<Meeting> {
    return this.httpClient.post<Meeting>(`${this.route}/meetings`, draft);
  }

  cancelMeeting(id: string): Observable<Meeting> {
    return this.httpClient.post<Meeting>(`${this.route}/meetings/${id}/cancel`, {});
  }
}
