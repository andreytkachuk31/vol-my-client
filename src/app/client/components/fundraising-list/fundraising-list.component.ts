import { Component, OnInit } from '@angular/core';
import { Fundraising } from '../../../shared/types/fundrising.model';
import { FundraisingService } from '../../../shared/services/fundraising/fundraising.service';

@Component({
  selector: 'app-fundrisings',
  templateUrl: './fundraising-list.component.html',
  styleUrls: ['./fundraising-list.component.css']
})
export class FundraisingListComponent implements OnInit {

  fundraisings: Fundraising[] = [];

  constructor(
    private fundraisingService: FundraisingService
  ) {}

  ngOnInit(): void {
    this.fundraisingService.getFundraisings()
      .subscribe(fundraisings => this.fundraisings = fundraisings);
  }
}
