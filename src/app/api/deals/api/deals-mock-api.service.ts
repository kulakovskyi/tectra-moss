import { Injectable, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import {
  ListPage,
  MockBackendService,
  mockListPage,
  notFoundError,
  unauthorizedError,
  validationError,
} from '@moss-api/shared/http';
import { SessionTokenService } from '@moss-api/shared/session';
import { COMPANY_DIRECTORY } from '@moss-api/companies';
import { DealsApiService } from './deals-api.service';
import {
  Deal,
  DealDraft,
  DealMove,
  DealOwner,
  DealPatch,
  DealsBoardQuery,
  DealsQuery,
} from '../dto/deal.dto';
import { DealComment, DealCommentDraft, DealFile } from '../dto/deal-details.dto';
import { DealStage } from '../dto/deal-stage.enum';
import {
  DEAL_OWNERS,
  DEAL_STAGE_PROBABILITY,
  DEALS_CURRENCY,
  createDealCommentsFixtures,
  createDealFilesFixtures,
  createDealsFixtures,
} from '../data/deals-fixtures.data';

@Injectable({ providedIn: 'root' })
export class DealsMockApiService extends DealsApiService {
  private mockBackendService = inject(MockBackendService);
  private sessionTokenService = inject(SessionTokenService);
  private readonly deals = signal<Deal[]>(createDealsFixtures());
  private readonly comments = signal<DealComment[]>(createDealCommentsFixtures());
  private readonly files = signal<DealFile[]>(createDealFilesFixtures());

  listDealsBoard(query: DealsBoardQuery): Observable<Deal[]> {
    return this.mockBackendService.respond(() =>
      this.mockBackendService.visibleRows(this.deals()).filter((deal) => this.matches(deal, query)),
    );
  }

  listDeals(query: DealsQuery): Observable<ListPage<Deal>> {
    return this.mockBackendService.respond(() =>
      mockListPage(
        this.mockBackendService.visibleRows(this.deals()),
        { ...query, search: '' },
        {
          searchIn: ['name'],
          filter: (deal) => this.matches(deal, query),
          sortValue: (deal, field) =>
            field === 'company'
              ? deal.company.name
              : field === 'owner'
                ? deal.owner.name
                : deal[field as keyof Deal],
        },
      ),
    );
  }

  listCompanyDeals(companyId: string): Observable<Deal[]> {
    return this.mockBackendService.respond(() =>
      this.deals()
        .filter((deal) => deal.company.id === companyId)
        .sort((a, b) => a.closeDate.localeCompare(b.closeDate)),
    );
  }

  listDealOwners(): Observable<DealOwner[]> {
    return this.mockBackendService.respond(() => [...DEAL_OWNERS]);
  }

  getDeal(id: string): Observable<Deal> {
    return this.mockBackendService.respond(() => this.findDeal(id));
  }

  createDeal(draft: DealDraft): Observable<Deal> {
    return this.mockBackendService.respond(() => {
      const name = draft.name.trim();
      const company = COMPANY_DIRECTORY.find((item) => item.id === draft.companyId);
      const owner = DEAL_OWNERS.find((item) => item.id === draft.ownerId);
      if (!name || !company || !owner) {
        throw validationError({
          ...(name ? {} : { name: 'required' }),
          ...(company ? {} : { companyId: 'unknown' }),
          ...(owner ? {} : { ownerId: 'unknown' }),
        });
      }
      const deal: Deal = {
        id: this.mockBackendService.nextId('deal'),
        name,
        company: { id: company.id, name: company.name },
        owner,
        stage: draft.stage,
        amount: Math.max(0, draft.amount),
        currency: DEALS_CURRENCY,
        probability: DEAL_STAGE_PROBABILITY[draft.stage],
        priority: 3,
        closeDate: draft.closeDate,
        lineItems: [],
        createdAt: this.mockBackendService.now(),
      };
      this.deals.update((deals) => [deal, ...deals]);
      return deal;
    });
  }

  updateDeal(id: string, patch: DealPatch): Observable<Deal> {
    return this.mockBackendService.respond(() => {
      const deal: Deal = { ...this.findDeal(id), ...patch };
      if (deal.probability < 0 || deal.probability > 100) {
        throw validationError({ probability: 'range' });
      }
      this.deals.update((deals) => deals.map((item) => (item.id === id ? deal : item)));
      return deal;
    });
  }

  moveDeal(id: string, move: DealMove): Observable<Deal> {
    return this.mockBackendService.respond(() => {
      const current = this.findDeal(id);
      const deal: Deal = {
        ...current,
        stage: move.stage,
        probability:
          move.stage === DealStage.Won || move.stage === DealStage.Lost
            ? DEAL_STAGE_PROBABILITY[move.stage]
            : current.probability,
      };
      const rest = this.deals().filter((item) => item.id !== id);
      const anchor = move.afterId
        ? rest.findIndex((item) => item.id === move.afterId)
        : move.beforeId
          ? rest.findIndex((item) => item.id === move.beforeId) + 1
          : -1;
      const index = anchor < 0 ? rest.length : anchor;
      this.deals.set([...rest.slice(0, index), deal, ...rest.slice(index)]);
      return deal;
    });
  }

  listDealComments(dealId: string): Observable<DealComment[]> {
    return this.mockBackendService.respond(() => {
      this.findDeal(dealId);
      return this.comments()
        .filter((comment) => comment.dealId === dealId)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    });
  }

  createDealComment(dealId: string, draft: DealCommentDraft): Observable<DealComment> {
    return this.mockBackendService.respond(() => {
      this.findDeal(dealId);
      const text = draft.text.trim();
      if (!text) {
        throw validationError({ text: 'required' });
      }
      const comment: DealComment = {
        id: this.mockBackendService.nextId('deal-comment'),
        dealId,
        author: this.currentOwner(),
        text,
        createdAt: this.mockBackendService.now(),
      };
      this.comments.update((comments) => [comment, ...comments]);
      return comment;
    });
  }

  listDealFiles(dealId: string): Observable<DealFile[]> {
    return this.mockBackendService.respond(() => {
      this.findDeal(dealId);
      return this.files()
        .filter((file) => file.dealId === dealId)
        .sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
    });
  }

  uploadDealFiles(dealId: string, files: File[]): Observable<DealFile[]> {
    return this.mockBackendService.respond(() => {
      this.findDeal(dealId);
      const author = this.currentOwner();
      const uploaded: DealFile[] = files.map((file) => ({
        id: this.mockBackendService.nextId('deal-file'),
        dealId,
        name: file.name,
        type: file.type,
        size: file.size,
        url: URL.createObjectURL(file),
        uploadedBy: author.name,
        uploadedAt: this.mockBackendService.now(),
      }));
      this.files.update((current) => [...uploaded, ...current]);
      return uploaded;
    });
  }

  deleteDealFile(dealId: string, fileId: string): Observable<void> {
    return this.mockBackendService.respond(() => {
      if (!this.files().some((file) => file.id === fileId && file.dealId === dealId)) {
        throw notFoundError();
      }
      this.files.update((files) => files.filter((file) => file.id !== fileId));
    });
  }

  private matches(deal: Deal, query: DealsBoardQuery): boolean {
    const search = query.search.trim().toLowerCase();
    return (
      (!query.ownerId || deal.owner.id === query.ownerId) &&
      (!search ||
        deal.name.toLowerCase().includes(search) ||
        deal.company.name.toLowerCase().includes(search))
    );
  }

  private currentOwner(): DealOwner {
    const userId = this.sessionTokenService.value()?.replace('mock.', '');
    const owner = DEAL_OWNERS.find((item) => item.id === userId);
    if (!owner) {
      throw unauthorizedError();
    }
    return owner;
  }

  private findDeal(id: string): Deal {
    const deal = this.deals().find((item) => item.id === id);
    if (!deal) {
      throw notFoundError();
    }
    return deal;
  }
}
