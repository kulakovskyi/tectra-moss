import { MS_IN_DAY, MS_IN_HOUR, MS_IN_MINUTE, startOfDay } from '@tectra-ng/utils/date';
import { Meeting, MeetingAttendee } from '../dto/meeting.dto';
import { MeetingStatus } from '../dto/meeting-status.enum';
import { MeetingType } from '../dto/meeting-type.enum';
import { MEETING_SLOT_MINUTES } from './calendar.data';

export const MEETING_ATTENDEES: readonly MeetingAttendee[] = [
  { id: 'user-1', name: 'Olivia Hart', company: null },
  { id: 'user-2', name: 'Daniel Reyes', company: null },
  { id: 'user-3', name: 'Priya Nair', company: null },
  { id: 'user-4', name: 'Tom Becker', company: null },
  { id: 'contact-1', name: 'Ava Varga', company: 'Northwind Labs' },
  { id: 'contact-2', name: 'Oscar Novak', company: 'Mosswood Dental' },
  { id: 'contact-3', name: 'Clara Marsh', company: 'Willow Analytics' },
  { id: 'contact-4', name: 'Elias Moreau', company: 'Harbor & Pine' },
  { id: 'contact-7', name: 'Maya Vance', company: 'Quarry Bikes' },
  { id: 'guest-acme', name: 'Sam Whitlock', company: 'Acme Corp' },
  { id: 'guest-globex', name: 'Rita Calloway', company: 'Globex' },
  { id: 'guest-initech', name: 'Ben Ortiz', company: 'Initech' },
];

const MEETING_ROWS: readonly [
  number,
  number,
  number,
  number,
  string,
  MeetingType,
  string[],
  boolean,
][] = [
  [-18, 10, 0, 2, 'Kickoff with Northwind Labs', MeetingType.Video, ['user-1', 'contact-1'], false],
  [-16, 14, 0, 1, 'Pricing call with Globex', MeetingType.Call, ['user-2', 'guest-globex'], false],
  [
    -12,
    11,
    0,
    2,
    'Product demo for Initech',
    MeetingType.Demo,
    ['user-1', 'user-3', 'guest-initech'],
    false,
  ],
  [
    -11,
    15,
    30,
    1,
    'Weekly pipeline sync',
    MeetingType.Video,
    ['user-1', 'user-2', 'user-3', 'user-4'],
    false,
  ],
  [-9, 9, 30, 1, 'Intro call with Quarry Bikes', MeetingType.Call, ['user-4', 'contact-7'], true],
  [
    -7,
    13,
    0,
    2,
    'Site visit at Harbor & Pine',
    MeetingType.InPerson,
    ['user-2', 'contact-4'],
    false,
  ],
  [
    -4,
    15,
    30,
    1,
    'Weekly pipeline sync',
    MeetingType.Video,
    ['user-1', 'user-2', 'user-3', 'user-4'],
    false,
  ],
  [
    -3,
    10,
    0,
    1,
    'Renewal check-in with Ava Varga',
    MeetingType.Call,
    ['user-1', 'contact-1'],
    false,
  ],
  [
    -2,
    14,
    0,
    2,
    'Security review with Acme Corp',
    MeetingType.Video,
    ['user-3', 'guest-acme'],
    false,
  ],
  [
    -1,
    11,
    30,
    1,
    'Onboarding call with Mosswood Dental',
    MeetingType.Video,
    ['user-1', 'contact-2'],
    false,
  ],
  [
    0,
    9,
    0,
    1,
    'Daily stand-up',
    MeetingType.Video,
    ['user-1', 'user-2', 'user-3', 'user-4'],
    false,
  ],
  [
    0,
    16,
    0,
    1,
    'Contract walkthrough with Clara Marsh',
    MeetingType.Call,
    ['user-1', 'contact-3'],
    false,
  ],
  [
    1,
    10,
    0,
    2,
    'Product demo for Acme Corp',
    MeetingType.Demo,
    ['user-1', 'user-2', 'guest-acme'],
    false,
  ],
  [
    1,
    14,
    30,
    1,
    'Coaching session with Tom Becker',
    MeetingType.InPerson,
    ['user-1', 'user-4'],
    false,
  ],
  [2, 11, 0, 1, 'Pilot scope call with Copperline Foods', MeetingType.Call, ['user-3'], false],
  [
    3,
    15,
    30,
    1,
    'Weekly pipeline sync',
    MeetingType.Video,
    ['user-1', 'user-2', 'user-3', 'user-4'],
    false,
  ],
  [4, 9, 30, 2, 'Workshop at Harbor & Pine', MeetingType.InPerson, ['user-2', 'contact-4'], false],
  [6, 13, 0, 1, 'Follow-up with Maya Vance', MeetingType.Call, ['user-4', 'contact-7'], false],
  [
    8,
    10,
    30,
    2,
    'Quarterly business review with Globex',
    MeetingType.Video,
    ['user-1', 'user-2', 'guest-globex'],
    false,
  ],
  [
    10,
    15,
    30,
    1,
    'Weekly pipeline sync',
    MeetingType.Video,
    ['user-1', 'user-2', 'user-3', 'user-4'],
    false,
  ],
  [
    11,
    11,
    0,
    2,
    'Training for the Initech team',
    MeetingType.Demo,
    ['user-3', 'guest-initech'],
    false,
  ],
  [
    14,
    14,
    0,
    1,
    'Renewal terms with Northwind Labs',
    MeetingType.Call,
    ['user-1', 'contact-1'],
    false,
  ],
  [17, 10, 0, 1, 'Check-in with Clara Marsh', MeetingType.Video, ['user-1', 'contact-3'], false],
  [
    22,
    13,
    30,
    2,
    'Planning day for next quarter',
    MeetingType.InPerson,
    ['user-1', 'user-2', 'user-3', 'user-4'],
    false,
  ],
  [
    27,
    11,
    0,
    1,
    'Pilot results with Copperline Foods',
    MeetingType.Video,
    ['user-3', 'user-1'],
    false,
  ],
];

const NEXT_MEETING_LEAD_MINUTES = 95;

function attendeesOf(ids: readonly string[]): MeetingAttendee[] {
  return MEETING_ATTENDEES.filter((attendee) => ids.includes(attendee.id));
}

function workday(time: number): number {
  const day = new Date(time).getDay();
  return day === 6 ? time + 2 * MS_IN_DAY : day === 0 ? time + MS_IN_DAY : time;
}

export function createMeetingsFixtures(now: number): Meeting[] {
  const today = startOfDay(now).getTime();
  const slot = MEETING_SLOT_MINUTES * MS_IN_MINUTE;
  const meetings = MEETING_ROWS.map(
    ([day, hour, minute, slots, title, type, attendeeIds, cancelled], index): Meeting => {
      const start =
        (day === 0 ? today : workday(today + day * MS_IN_DAY)) +
        hour * MS_IN_HOUR +
        minute * MS_IN_MINUTE;
      return {
        id: `meeting-${index + 1}`,
        title,
        type,
        status: cancelled ? MeetingStatus.Cancelled : MeetingStatus.Scheduled,
        startsAt: new Date(start).toISOString(),
        endsAt: new Date(start + slots * slot).toISOString(),
        attendees: attendeesOf(attendeeIds),
        notes: '',
        createdAt: new Date(start - 10 * MS_IN_DAY).toISOString(),
      };
    },
  );
  const nextStart = Math.ceil((now + NEXT_MEETING_LEAD_MINUTES * MS_IN_MINUTE) / slot) * slot;
  return [
    ...meetings,
    {
      id: 'meeting-next',
      title: 'Discovery call with Globex',
      type: MeetingType.Video,
      status: MeetingStatus.Scheduled,
      startsAt: new Date(nextStart).toISOString(),
      endsAt: new Date(nextStart + slot).toISOString(),
      attendees: attendeesOf(['user-1', 'user-2', 'guest-globex']),
      notes: 'Rita wants to see the reporting module and talk about a pilot for two teams.',
      createdAt: new Date(now - 2 * MS_IN_DAY).toISOString(),
    },
  ];
}
