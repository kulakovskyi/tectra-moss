import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Injector,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, TranslocoService, translateObjectSignal } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxConfirmService } from '@tectra-ng/ui/confirm';
import { TxDialogService } from '@tectra-ng/ui/dialog';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import {
  TxTabItem,
  TxTabPanel,
  TxTabPanelContent,
  TxTabPanels,
  TxTabValue,
  TxTabs,
} from '@tectra-ng/ui/tabs';
import { TxGoBack } from '@tectra-ng/utils/go-back';
import { TxTitle } from '@tectra-ng/utils/title';
import { firstValueFrom } from 'rxjs';
import { CompanyNote } from '@moss-api/companies';
import { MossSessionService } from '@moss-pages/shared/auth';
import { ErrorMessagePipe, asApiError } from '@moss-pages/shared/errors';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { COMPANY_DETAIL_TABS } from '../../data/company-detail.data';
import { COMPANY_DETAIL_SCOPE } from '../../data/company-detail-scope.data';
import { CompanyFactsDialogComponent } from '../../modals/company-facts-dialog/company-facts-dialog.component';
import { provideCompanyDetailScope } from '../../providers/transloco.provider';
import { CompanyDetailService } from '../../services/company-detail.service';
import { CompanyDetailTab } from '../../types/company-detail-tab.enum';
import { CompanyFactsDialogData } from '../../types/company-facts-dialog-data.interface';
import { CompanyContactsComponent } from '../company-contacts/company-contacts.component';
import { CompanyDealsComponent } from '../company-deals/company-deals.component';
import { CompanyDetailSkeletonComponent } from '../company-detail-skeleton/company-detail-skeleton.component';
import { CompanyFactsComponent } from '../company-facts/company-facts.component';
import { CompanyIdentityComponent } from '../company-identity/company-identity.component';
import { CompanyNotesComponent } from '../company-notes/company-notes.component';
import { CompanyOverviewComponent } from '../company-overview/company-overview.component';

@Component({
  selector: 'moss-company-detail',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxCard,
    TxMessage,
    TxMessageActions,
    TxTabs,
    TxTabPanels,
    TxTabPanel,
    TxTabPanelContent,
    TxGoBack,
    ErrorMessagePipe,
    CompanyContactsComponent,
    CompanyDealsComponent,
    CompanyDetailSkeletonComponent,
    CompanyFactsComponent,
    CompanyIdentityComponent,
    CompanyNotesComponent,
    CompanyOverviewComponent,
  ],
  providers: [provideCompanyDetailScope(), CompanyDetailService],
  templateUrl: './company-detail.component.html',
  styleUrl: './company-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompanyDetailComponent {
  private companyDetailService = inject(CompanyDetailService);
  private mossSessionService = inject(MossSessionService);
  private txConfirmService = inject(TxConfirmService);
  private txDialogService = inject(TxDialogService);
  private translocoService = inject(TranslocoService);
  private txTitle = inject(TxTitle);
  private injector = inject(Injector);
  private destroyRef = inject(DestroyRef);
  private tabTexts = translateObjectSignal('tabs', {}, COMPANY_DETAIL_SCOPE);

  protected readonly tabValue = CompanyDetailTab;
  protected readonly tab = signal<TxTabValue>(CompanyDetailTab.Overview);
  protected readonly company = this.companyDetailService.company;
  protected readonly contacts = this.companyDetailService.contacts;
  protected readonly deals = this.companyDetailService.deals;
  protected readonly notes = this.companyDetailService.notes;
  protected readonly contactItems = this.companyDetailService.contactItems;
  protected readonly dealItems = this.companyDetailService.dealItems;
  protected readonly noteItems = this.companyDetailService.noteItems;
  protected readonly openDeals = this.companyDetailService.openDeals;
  protected readonly openPipeline = this.companyDetailService.openPipeline;
  protected readonly nextDeal = this.companyDetailService.nextDeal;
  protected readonly isSavingFacts = this.companyDetailService.isSavingFacts;
  protected readonly isSavingNote = this.companyDetailService.isSavingNote;
  protected readonly deletingNoteId = this.companyDetailService.deletingNoteId;
  protected readonly currentUserId = computed(() => this.mossSessionService.user()?.id ?? null);
  protected readonly noteControl = new FormControl('', { nonNullable: true });
  protected readonly isNotFound = computed(() => asApiError(this.company.error())?.status === 404);
  protected readonly tabs = computed<TxTabItem[]>(() => {
    const texts = this.tabTexts();
    const counts: Record<CompanyDetailTab, number | undefined> = {
      [CompanyDetailTab.Overview]: undefined,
      [CompanyDetailTab.Contacts]: this.contactItems()?.length,
      [CompanyDetailTab.Deals]: this.dealItems()?.length,
      [CompanyDetailTab.Notes]: this.noteItems()?.length,
    };
    return COMPANY_DETAIL_TABS.map((tab) => ({
      value: tab,
      label: texts?.[tab] ?? '',
      badge: counts[tab] || null,
    }));
  });

  constructor() {
    effect(() => {
      this.txTitle.setPage(this.companyDetailService.companyValue()?.name, { translate: false });
    });
  }

  selectTab(value: TxTabValue | undefined): void {
    if (value !== undefined) {
      this.tab.set(value);
    }
  }

  openContacts(): void {
    this.tab.set(CompanyDetailTab.Contacts);
  }

  editFacts(): void {
    const company = this.companyDetailService.companyValue();
    if (!company) {
      return;
    }
    this.txDialogService.open<CompanyFactsDialogComponent, CompanyFactsDialogData, boolean>(
      CompanyFactsDialogComponent,
      { data: { company }, size: 'medium', injector: this.injector },
    );
  }

  addNote(): void {
    const text = this.noteControl.value.trim();
    if (!text) {
      return;
    }
    this.companyDetailService
      .addCompanyNote({ text })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.noteControl.reset());
  }

  confirmDeleteNote(note: CompanyNote): void {
    const key = `${MossTranslationScope.CompanyDetail}.confirmDeleteNote`;
    void this.txConfirmService.dialog({
      title: this.translocoService.translate(`${key}.title`),
      message: this.translocoService.translate(`${key}.message`),
      severity: 'danger',
      icon: 'trash',
      acceptLabel: this.translocoService.translate(`${key}.accept`),
      rejectLabel: this.translocoService.translate(`${key}.reject`),
      accept: () =>
        firstValueFrom(
          this.companyDetailService
            .deleteCompanyNote(note)
            .pipe(takeUntilDestroyed(this.destroyRef)),
          { defaultValue: undefined },
        ),
    });
  }

  reloadCompany(): void {
    this.companyDetailService.reloadCompany();
  }

  reloadContacts(): void {
    this.companyDetailService.reloadContacts();
  }

  reloadDeals(): void {
    this.companyDetailService.reloadDeals();
  }

  reloadNotes(): void {
    this.companyDetailService.reloadNotes();
  }
}
