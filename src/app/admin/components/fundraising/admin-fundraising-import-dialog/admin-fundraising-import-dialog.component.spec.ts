import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminFundraisingImportDialogComponent } from './admin-fundraising-import-dialog.component';

describe('AdminFundraisingImportDialogComponent', () => {
  let component: AdminFundraisingImportDialogComponent;
  let fixture: ComponentFixture<AdminFundraisingImportDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminFundraisingImportDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminFundraisingImportDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
