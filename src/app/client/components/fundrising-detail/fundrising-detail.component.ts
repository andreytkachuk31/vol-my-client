import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-fundrising-detail',
  templateUrl: './fundrising-detail.component.html',
  styleUrls: ['./fundrising-detail.component.css']
})
export class FundrisingDetailComponent implements OnInit {

  navTabs: Map<string, string> = new Map<string, string>()

  constructor() {}

  ngOnInit(): void {
    this.navTabs.set('fundraising-about-tab', 'fundraising-about-content');
    this.navTabs.set('fundraising-donates-tab', 'fundraising-donates-content');
  }

  toggleDonateTab(event: MouseEvent): void {
    const currentElement = (event.target as Element);

    this.navTabs.forEach((value: string, key: string) => {
      const navTabElement = document.getElementById(key);
      const navContentElement = document.getElementById(value);

      if (currentElement.id == key) {
        navTabElement?.classList.add('active');
        navContentElement?.classList.add('active');
      } else {
        navTabElement?.classList.remove('active');
        navContentElement?.classList.remove('active');
      }
    });
  }
}
