import { ChangeDetectionStrategy, Component, DOCUMENT, inject } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxMascot } from '@tectra-ng/blocks/mascot';
import { TxIcon } from '@tectra-ng/icons';
import { TxButton } from '@tectra-ng/ui/button';
import { MAINTENANCE_FACTS } from '../../data/maintenance.data';
import { provideMaintenanceScope } from '../../providers/transloco.provider';
import { MaintenanceGridComponent } from '../maintenance-grid/maintenance-grid.component';

@Component({
  selector: 'moss-maintenance-screen',
  imports: [TranslocoDirective, TxMascot, TxIcon, TxButton, MaintenanceGridComponent],
  providers: [provideMaintenanceScope()],
  templateUrl: './maintenance-screen.component.html',
  styleUrl: './maintenance-screen.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MaintenanceScreenComponent {
  private document = inject(DOCUMENT);

  protected readonly facts = MAINTENANCE_FACTS;

  reloadPage(): void {
    this.document.location.reload();
  }
}
