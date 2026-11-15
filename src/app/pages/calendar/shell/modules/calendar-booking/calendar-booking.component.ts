import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  input,
  model,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { map } from 'rxjs';
import { MeetingType } from '@moss-api/calendar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxDatePicker } from '@tectra-ng/ui/datepicker';
import { TxDrawer, TxDrawerFooter } from '@tectra-ng/ui/drawer';
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxMessage } from '@tectra-ng/ui/message';
import { TxMultiselect } from '@tectra-ng/ui/multiselect';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxTextarea } from '@tectra-ng/ui/textarea';
import { TxToggleButton } from '@tectra-ng/ui/toggle-button';
import { TxDatePipe } from '@tectra-ng/utils/date';
import {
  CALENDAR_SKELETON_SLOTS,
  CALENDAR_TIME_FORMAT,
  CALENDAR_WEEKEND_DAYS,
  MEETING_NOTES_MAX_LENGTH,
  MEETING_TITLE_MAX_LENGTH,
  MEETING_TYPE_ICONS,
  MEETING_TYPES,
} from '../../data/calendar.data';
import { CALENDAR_SCOPE } from '../../data/calendar-scope.data';
import { CalendarService } from '../../services/calendar.service';
import { CalendarOption } from '../../types/calendar-option.interface';
import { MeetingFormControls } from '../../types/meeting-form.interface';

@Component({
  selector: 'moss-calendar-booking',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    TranslocoDirective,
    TxButton,
    TxDatePicker,
    TxDrawer,
    TxDrawerFooter,
    TxField,
    TxInput,
    TxMessage,
    TxMultiselect,
    TxSelect,
    TxSkeleton,
    TxTextarea,
    TxToggleButton,
    TxDatePipe,
  ],
  templateUrl: './calendar-booking.component.html',
  styleUrl: './calendar-booking.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarBookingComponent {
  private calendarService = inject(CalendarService);
  private destroyRef = inject(DestroyRef);
  private typeLabels = translateObjectSignal('types', {}, CALENDAR_SCOPE);

  readonly visible = model(false);
  readonly day = input.required<Date>();

  protected readonly slots = this.calendarService.slots;
  protected readonly slotList = this.calendarService.slotList;
  protected readonly isBooking = this.calendarService.isBooking;
  protected readonly fieldErrors = this.calendarService.fieldErrors;
  protected readonly today = this.calendarService.today;
  protected readonly weekendDays = CALENDAR_WEEKEND_DAYS;
  protected readonly timeFormat = CALENDAR_TIME_FORMAT;
  protected readonly typeIcons = MEETING_TYPE_ICONS;
  protected readonly titleMaxLength = MEETING_TITLE_MAX_LENGTH;
  protected readonly notesMaxLength = MEETING_NOTES_MAX_LENGTH;
  protected readonly skeletonSlots = Array.from(
    { length: CALENDAR_SKELETON_SLOTS },
    (_, index) => index,
  );

  protected readonly form = new FormGroup<MeetingFormControls>({
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(MEETING_TITLE_MAX_LENGTH)],
    }),
    type: new FormControl(MeetingType.Video, { nonNullable: true }),
    day: new FormControl<Date | null>(null, { validators: [Validators.required] }),
    startsAt: new FormControl<string | null>(null, { validators: [Validators.required] }),
    attendeeIds: new FormControl<string[]>([], {
      nonNullable: true,
      validators: [Validators.required],
    }),
    notes: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(MEETING_NOTES_MAX_LENGTH)],
    }),
  });

  protected readonly selectedSlot = toSignal(this.form.controls.startsAt.valueChanges, {
    initialValue: null,
  });
  protected readonly isSlotMissing = toSignal(
    this.form.controls.startsAt.events.pipe(
      map(() => this.form.controls.startsAt.touched && this.form.controls.startsAt.invalid),
    ),
    { initialValue: false },
  );
  protected readonly freeSlots = computed(
    () => this.slotList().filter((slot) => !slot.busy).length,
  );
  protected readonly typeOptions = computed<CalendarOption[]>(() => {
    const labels = this.typeLabels();
    return MEETING_TYPES.map((type) => ({ value: type, label: labels?.[type] ?? '' }));
  });
  protected readonly attendeeOptions = computed<CalendarOption[]>(() =>
    this.calendarService.attendeeList().map((attendee) => ({
      value: attendee.id,
      label: attendee.company ? `${attendee.name}, ${attendee.company}` : attendee.name,
    })),
  );

  startBooking(): void {
    this.calendarService.clearFieldErrors();
    this.form.reset({
      title: '',
      type: MeetingType.Video,
      day: this.day(),
      startsAt: null,
      attendeeIds: [],
      notes: '',
    });
    this.calendarService.changeBookingDay(this.day());
  }

  changeDay(day: unknown): void {
    this.form.controls.startsAt.setValue(null);
    this.calendarService.changeBookingDay(day instanceof Date ? day : null);
  }

  pickSlot(startsAt: string, picked: boolean): void {
    this.form.controls.startsAt.setValue(picked ? startsAt : null);
    this.form.controls.startsAt.markAsTouched();
  }

  reloadSlots(): void {
    this.calendarService.reloadSlots();
  }

  bookMeeting(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { title, type, startsAt, attendeeIds, notes } = this.form.getRawValue();
    if (!startsAt) {
      return;
    }
    this.calendarService
      .bookMeeting({ title, type, startsAt, attendeeIds, notes })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.visible.set(false));
  }
}
