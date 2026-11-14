import { Injectable, Signal, computed, signal } from '@angular/core';
import { TxNetworkState, TxNetworkStatus } from '@tectra-ng/blocks/network-status';

@Injectable({ providedIn: 'root' })
export class MossNetworkService {
  private readonly networkStatus = signal<Signal<TxNetworkStatus | undefined> | null>(null);

  readonly status = computed<TxNetworkState>(() => this.networkStatus()?.()?.status() ?? 'online');

  connectNetworkStatus(networkStatus: Signal<TxNetworkStatus | undefined>): void {
    this.networkStatus.set(networkStatus);
  }

  simulateOffline(): void {
    this.networkStatus()?.()?.onOffline();
  }

  simulateOnline(): void {
    this.networkStatus()?.()?.onOnline();
  }
}
