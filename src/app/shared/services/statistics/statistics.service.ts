import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Statistics } from '../../types/statistics.model';

@Injectable({ providedIn: 'root' })
export class StatisticsService {

  private readonly statisticsUrl = 'http://localhost:8080/statistics';

  constructor(
    private readonly httpClient: HttpClient
  ) {}

  getStatistics(): Observable<Statistics> {
    return this.httpClient.get<Statistics>(this.statisticsUrl);
  }
}
