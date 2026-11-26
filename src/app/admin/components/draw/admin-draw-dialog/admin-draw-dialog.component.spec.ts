import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminDrawDialogComponent } from './admin-draw-dialog.component';

describe('AdminDrawDialogComponent', () => {
  let component: AdminDrawDialogComponent;
  let fixture: ComponentFixture<AdminDrawDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminDrawDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminDrawDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
