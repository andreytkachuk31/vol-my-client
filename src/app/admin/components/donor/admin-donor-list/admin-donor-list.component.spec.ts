import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminDonorListComponent } from './admin-donor-list.component';

describe('AdminDonorListComponent', () => {
  let component: AdminDonorListComponent;
  let fixture: ComponentFixture<AdminDonorListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminDonorListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminDonorListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
