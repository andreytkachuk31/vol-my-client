import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { StatisticsService } from '../../../shared/services/statistics/statistics.service';
import { Statistics } from '../../../shared/types/statistics.model';

@Component({
  selector: 'app-admin-statistics',
  templateUrl: './admin-statistics.component.html',
  styleUrls: ['./admin-statistics.component.css']
})
export class AdminStatisticsComponent implements OnInit, OnDestroy {
  statistics: Statistics | null = null;
  loading = false;
  error = false;

  private readonly destroyed = new Subject<void>();

  constructor(private readonly statisticsService: StatisticsService) {}

  ngOnInit(): void {
    this.loadStatistics();
  }

  ngOnDestroy(): void {
    this.destroyed.next();
    this.destroyed.complete();
  }

  loadStatistics(): void {
    this.loading = true;
    this.error = false;
    this.statistics = null;

    this.statisticsService.getStatistics().pipe(takeUntil(this.destroyed)).subscribe({
      next: (statistics) => {
        this.statistics = statistics;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.error = true;
      }
    });
  }
}
