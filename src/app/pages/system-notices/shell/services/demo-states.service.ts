import { DOCUMENT, Injectable, computed, inject } from '@angular/core';
import {
  MOCK_DEFAULT_BEHAVIOUR,
  MockBackendService,
  MockFailures,
  MockSpeed,
} from '@moss-api/shared/http';

@Injectable()
export class DemoStatesService {
  private mockBackendService = inject(MockBackendService);
  private document = inject(DOCUMENT);

  readonly behaviour = this.mockBackendService.behaviour;
  readonly isChanged = computed(() => {
    const behaviour = this.behaviour();
    return (
      behaviour.speed !== MOCK_DEFAULT_BEHAVIOUR.speed ||
      behaviour.failures !== MOCK_DEFAULT_BEHAVIOUR.failures ||
      behaviour.empty !== MOCK_DEFAULT_BEHAVIOUR.empty
    );
  });

  changeApiSpeed(speed: MockSpeed): void {
    this.mockBackendService.updateBehaviour({ speed });
  }

  changeApiFailures(failures: MockFailures): void {
    this.mockBackendService.updateBehaviour({ failures });
  }

  changeEmptyData(empty: boolean): void {
    this.mockBackendService.updateBehaviour({ empty });
  }

  resetApiBehaviour(): void {
    this.mockBackendService.updateBehaviour(MOCK_DEFAULT_BEHAVIOUR);
  }

  reloadApp(): void {
    this.document.location.reload();
  }

  reloadWithApiDown(): void {
    this.mockBackendService.updateBehaviour({ downAtStart: true });
    this.document.location.reload();
  }
}
