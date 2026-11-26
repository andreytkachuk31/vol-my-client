import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminFundraisingListComponent } from './admin-fundraising-list.component';

describe('AdminFundraisingListComponent', () => {
  let component: AdminFundraisingListComponent;
  let fixture: ComponentFixture<AdminFundraisingListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminFundraisingListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminFundraisingListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
