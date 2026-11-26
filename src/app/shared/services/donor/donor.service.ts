import { Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { Donor } from "../../types/donor.model";
import { Observable } from "rxjs";
import { Fundraising } from "../../types/fundrising.model";

@Injectable({ providedIn: 'root' })
export class DonorService {

  private readonly donorUrl = 'http://localhost:8080/donors';

  constructor(
    private readonly httpClient: HttpClient,
  ) {
  }

  getDonorsByFundraisingId(fundraisingId: number): Observable<Donor[]> {
    return this.httpClient.get<Donor[]>(this.donorUrl, {
      params: {
        fundraisingId: fundraisingId
      }
    });
  }

  addDonor(donor: Donor): Observable<Donor> {
    return this.httpClient.post<Donor>(this.donorUrl, donor);
  }

  updateDonor(donor: Donor, id?: number): Observable<Donor> {
    return this.httpClient.put<Donor>(`${this.donorUrl}/${id}`, donor);
  }

  deleteDonorById(id?: number) {
    return this.httpClient.delete<Donor>(`${this.donorUrl}/${id}`);
  }

  deleteDonorsByIds(ids: number[]) {
    return this.httpClient.delete<void>(this.donorUrl, {
      body: ids
    });
  }
}
