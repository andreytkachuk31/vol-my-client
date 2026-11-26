import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FundraisingListComponent } from './fundraising-list.component';

describe('VolmyFundrisingListComponent', () => {
  let component: FundraisingListComponent;
  let fixture: ComponentFixture<FundraisingListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FundraisingListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FundraisingListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
