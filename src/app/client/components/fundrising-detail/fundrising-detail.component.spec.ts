import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FundrisingDetailComponent } from './fundrising-detail.component';

describe('VolmyFundrisingDetailComponent', () => {
  let component: FundrisingDetailComponent;
  let fixture: ComponentFixture<FundrisingDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FundrisingDetailComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FundrisingDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
