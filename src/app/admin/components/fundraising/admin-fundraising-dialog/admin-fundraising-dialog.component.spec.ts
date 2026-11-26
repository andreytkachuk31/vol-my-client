import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminFundraisingDialogComponent } from './admin-fundraising-dialog.component';

describe('AdminFundraisingDialogComponent', () => {
  let component: AdminFundraisingDialogComponent;
  let fixture: ComponentFixture<AdminFundraisingDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminFundraisingDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminFundraisingDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
