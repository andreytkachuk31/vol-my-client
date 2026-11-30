import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Fundraising } from '../../types/fundrising.model';
import { ImportDetails } from "../../types/import.details.model";

@Injectable({ providedIn: 'root' })
export class FundraisingService {

  private readonly fundraisingUrl = 'http://localhost:8080/fundraisings';

  constructor(
    private readonly httpClient: HttpClient,
  ) {}

  getFundraisings(): Observable<Fundraising[]> {
    return this.httpClient.get<Fundraising[]>(this.fundraisingUrl);
  }

  getFundraisingById(id: number): Observable<Fundraising> {
    return this.httpClient.get<Fundraising>(`${this.fundraisingUrl}/${id}`);
  }

  createFundraising(fundraising: Fundraising): Observable<Fundraising> {
    return this.httpClient.post<Fundraising>(this.fundraisingUrl, fundraising);
  }

  updateFundraising(fundraising: Fundraising, id?: number): Observable<Fundraising> {
    return this.httpClient.put<Fundraising>(`${this.fundraisingUrl}/${id}`, fundraising);
  }

  deleteFundraisingById(id?: number) {
    return this.httpClient.delete<void>(`${this.fundraisingUrl}/${id}`);
  }

  deleteFundraisingsByIds(ids: number[]) {
    return this.httpClient.delete<void>(this.fundraisingUrl, {
      body: ids
    });
  }

  importFundraisings(file: File): Observable<string> {
    const formData: FormData = new FormData();
    formData.append('file', file);
    return this.httpClient.post(`${this.fundraisingUrl}/import`, formData, {
      responseType: 'text',
    });
  }

  getFundraisingImportStatus(importId: string): Observable<ImportDetails> {
    return this.httpClient.get<ImportDetails>(`${this.fundraisingUrl}/status/${importId}`);
  }

  lotteryFundraising(id?: number) {
    return this.httpClient.post<void>(`${this.fundraisingUrl}/${id}/lottery`, {});
  }
}
