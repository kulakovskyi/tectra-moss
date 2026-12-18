import { TxSelectButton } from '@tectra-ng/ui/select-button';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxTabItem } from '@tectra-ng/ui/tabs';
import { TxToggleSwitch } from '@tectra-ng/ui/toggle-switch';
import { MockBehaviour, MockFailures, MockSpeed } from '@moss-api/shared/http';
import {
  DEMO_ERROR_CONTACT_ROUTE,
  DEMO_FAILURES,
  DEMO_SPEEDS,
} from '../../data/system-notices.data';
import { SYSTEM_NOTICES_SCOPE } from '../../data/system-notices-scope.data';

@Component({
  selector: 'moss-demo-api-states',
  imports: [
    TxSelectButton,
    FormsModule,
    RouterLink,
    TranslocoDirective,
    TxButton,
    TxCard,
    TxToggleSwitch,
  ],
  templateUrl: './demo-api-states.component.html',
  styleUrl: './demo-api-states.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DemoApiStatesComponent {
  private speedTexts = translateObjectSignal('api.speed.options', {}, SYSTEM_NOTICES_SCOPE);
  private failureTexts = translateObjectSignal('api.errors.options', {}, SYSTEM_NOTICES_SCOPE);

  protected readonly errorContactRoute = DEMO_ERROR_CONTACT_ROUTE;

  readonly behaviour = input.required<MockBehaviour>();

  readonly speedChanged = output<MockSpeed>();
  readonly failuresChanged = output<MockFailures>();
  readonly emptyChanged = output<boolean>();
  readonly reloaded = output();
  readonly apiDownRequested = output();

  protected readonly speedTabs = computed<TxTabItem[]>(() => {
    const texts = this.speedTexts();
    return DEMO_SPEEDS.map((speed) => ({ value: speed, label: texts?.[speed] ?? '' }));
  });
  protected readonly failureTabs = computed<TxTabItem[]>(() => {
    const texts = this.failureTexts();
    return DEMO_FAILURES.map((failures) => ({ value: failures, label: texts?.[failures] ?? '' }));
  });

  changeSpeed(value: unknown): void {
    const speed = DEMO_SPEEDS.find((item) => item === value);
    if (speed) {
      this.speedChanged.emit(speed);
    }
  }

  changeFailures(value: unknown): void {
    const failures = DEMO_FAILURES.find((item) => item === value);
    if (failures) {
      this.failuresChanged.emit(failures);
    }
  }
}
