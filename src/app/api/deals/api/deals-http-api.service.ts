import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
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

@Injectable({ providedIn: 'root' })
export class DealsHttpApiService extends DealsApiService {
  private httpClient = inject(HttpClient);
  private route = 'deals';

  listDealsBoard(query: DealsBoardQuery): Observable<Deal[]> {
    return this.httpClient
      .get<Deal[]>(`${this.route}/board`, { params: buildHttpParams(query) })
      .pipe(retryHttpReads());
  }

  listDeals(query: DealsQuery): Observable<ListPage<Deal>> {
    return this.httpClient
      .get<ListPage<Deal>>(this.route, { params: buildHttpParams(query) })
      .pipe(retryHttpReads());
  }

  listCompanyDeals(companyId: string): Observable<Deal[]> {
    return this.httpClient
      .get<Deal[]>(this.route, { params: buildHttpParams({ companyId }) })
      .pipe(retryHttpReads());
  }

  listDealOwners(): Observable<DealOwner[]> {
    return this.httpClient.get<DealOwner[]>(`${this.route}/owners`).pipe(retryHttpReads());
  }

  getDeal(id: string): Observable<Deal> {
    return this.httpClient.get<Deal>(`${this.route}/${id}`).pipe(retryHttpReads());
  }

  createDeal(draft: DealDraft): Observable<Deal> {
    return this.httpClient.post<Deal>(this.route, draft);
  }

  updateDeal(id: string, patch: DealPatch): Observable<Deal> {
    return this.httpClient.patch<Deal>(`${this.route}/${id}`, patch);
  }

  moveDeal(id: string, move: DealMove): Observable<Deal> {
    return this.httpClient.post<Deal>(`${this.route}/${id}/move`, move);
  }

  listDealComments(dealId: string): Observable<DealComment[]> {
    return this.httpClient
      .get<DealComment[]>(`${this.route}/${dealId}/comments`)
      .pipe(retryHttpReads());
  }

  createDealComment(dealId: string, draft: DealCommentDraft): Observable<DealComment> {
    return this.httpClient.post<DealComment>(`${this.route}/${dealId}/comments`, draft);
  }

  listDealFiles(dealId: string): Observable<DealFile[]> {
    return this.httpClient.get<DealFile[]>(`${this.route}/${dealId}/files`).pipe(retryHttpReads());
  }

  uploadDealFiles(dealId: string, files: File[]): Observable<DealFile[]> {
    const body = new FormData();
    files.forEach((file) => body.append('files', file, file.name));
    return this.httpClient.post<DealFile[]>(`${this.route}/${dealId}/files`, body);
  }

  deleteDealFile(dealId: string, fileId: string): Observable<void> {
    return this.httpClient.delete<void>(`${this.route}/${dealId}/files/${fileId}`);
  }
}
