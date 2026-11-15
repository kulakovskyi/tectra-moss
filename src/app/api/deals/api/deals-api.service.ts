import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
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

export abstract class DealsApiService {
  abstract listDealsBoard(query: DealsBoardQuery): Observable<Deal[]>;
  abstract listDeals(query: DealsQuery): Observable<ListPage<Deal>>;
  abstract listCompanyDeals(companyId: string): Observable<Deal[]>;
  abstract listDealOwners(): Observable<DealOwner[]>;
  abstract getDeal(id: string): Observable<Deal>;
  abstract createDeal(draft: DealDraft): Observable<Deal>;
  abstract updateDeal(id: string, patch: DealPatch): Observable<Deal>;
  abstract moveDeal(id: string, move: DealMove): Observable<Deal>;
  abstract listDealComments(dealId: string): Observable<DealComment[]>;
  abstract createDealComment(dealId: string, draft: DealCommentDraft): Observable<DealComment>;
  abstract listDealFiles(dealId: string): Observable<DealFile[]>;
  abstract uploadDealFiles(dealId: string, files: File[]): Observable<DealFile[]>;
  abstract deleteDealFile(dealId: string, fileId: string): Observable<void>;
}
