import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from "@angular/router";
import { DonorService } from "../../../../shared/services/donor/donor.service";
import { Donor } from "../../../../shared/types/donor.model";
import { MatTableDataSource } from "@angular/material/table";
import { SelectionModel } from "@angular/cdk/collections";
import { MatPaginator } from "@angular/material/paginator";
import { MatSort } from "@angular/material/sort";

@Component({
  selector: 'app-admin-donor-list',
  templateUrl: './admin-donor-list.component.html',
  styleUrls: ['./admin-donor-list.component.css']
})
export class AdminDonorListComponent implements OnInit, AfterViewInit {

  fundraisingId?: number;

  donorDataSource = new MatTableDataSource<Donor>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  @ViewChild(MatSort) sort!: MatSort;

  selection: SelectionModel<Donor> = new SelectionModel<Donor>(true, []);

  constructor(
    private donorService: DonorService,
    private route: ActivatedRoute
  ) {
  }

  ngOnInit(): void {
    this.fundraisingId = Number(this.route.snapshot.queryParamMap.get("fundraisingId"));
    if (this.fundraisingId) {
      this.donorService.getDonorsByFundraisingId(this.fundraisingId)
        .subscribe(donors => this.donorDataSource.data = donors);
    }
  }

  ngAfterViewInit(): void {
    this.donorDataSource.paginator = this.paginator;
    this.donorDataSource.sort = this.sort;
  }

  isDonorDataSource() {
    return this.donorDataSource.data && this.donorDataSource.data.length > 0;
  }

  addRow() {
    const newDonor: Donor = {
      id: -(this.donorDataSource.data.length + 1),
      name: '',
      sum: 0,
      uiMetadata: {
        isNew: true,
        editing: true,
      }
    };
    this.donorDataSource.data = this.donorDataSource.data.concat(newDonor);
  }

  editRow(donor: Donor): void {
    donor.uiMetadata = {
      isNew: false,
      editing: true,
    }
  }

  saveRow(donor: Donor) {
    donor.uiMetadata!.editing = false;
    this.upsertDonor(donor);
  }

  cancelRow(donor: Donor) {
    if (donor.uiMetadata?.isNew) {
      this.donorDataSource.data = this.donorDataSource.data.filter(currentDonor => (currentDonor.id !== donor.id));
    } else {
      donor.uiMetadata!.editing = false;
    }
  }

  isEditMode(donor: Donor) {
    return donor?.uiMetadata?.editing;
  }

  deleteDonorById(id?: number) {
    this.donorService.deleteDonorById(id).subscribe(() => {
      this.donorDataSource.data = this.donorDataSource.data.filter(donor => donor.id !== id)
    })
  }

  deleteSelectedDonors() {
    const selectedIds = this.selection.selected.map(donor => donor.id).filter((id): id is number => id !== undefined)
    this.donorService.deleteDonorsByIds(selectedIds).subscribe(() => {
      this.donorDataSource.data = this.donorDataSource.data.filter(donor => !this.selection.isSelected(donor));
      this.selection.clear();
    });
  }

  isAllSelected(): boolean {
    const numSelected = this.selection.selected.length;
    const numRows = this.donorDataSource.data.length;
    return numSelected === numRows;
  }

  masterToggle(): void {
    this.isAllSelected()
      ? this.selection.clear()
      : this.donorDataSource.data.forEach(donor => this.selection.select(donor));
  }

  private upsertDonor(donorData: any) {
    const donor: Donor = {
      name: donorData.name,
      sum: donorData.sum,
      fundraisingId: this.fundraisingId,
    };
    if (donorData.uiMetadata?.isNew) {
      this.donorService.addDonor(donor).subscribe(newDonor => {
        this.updateDonorRow(donorData, newDonor);
      });
    } else {
      this.donorService.updateDonor(donor, donorData.id).subscribe(updatedDonor => {
        this.updateDonorRow(donorData, updatedDonor);
      });
    }
  }

  private updateDonorRow(donorData: any, newDonor: Donor) {
    const index = this.donorDataSource.data.findIndex(currentDonor => currentDonor.id === donorData.id);
    this.donorDataSource.data[index] = newDonor;
    this.donorDataSource.data = Object.assign([], this.donorDataSource.data);
  }
}
