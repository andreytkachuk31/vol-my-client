import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { Fundraising } from '../../../../shared/types/fundrising.model';
import { FundraisingService } from '../../../../shared/services/fundraising/fundraising.service';
import { MatDialog } from "@angular/material/dialog";
import { MatTableDataSource } from "@angular/material/table";
import { AdminFundraisingDialogComponent } from "../admin-fundraising-dialog/admin-fundraising-dialog.component";
import {
  AdminFundraisingImportDialogComponent
} from "../admin-fundraising-import-dialog/admin-fundraising-import-dialog.component";
import { SelectionModel } from "@angular/cdk/collections";
import { MatPaginator } from "@angular/material/paginator";
import { MatSort } from "@angular/material/sort";
import { AdminDrawDialogComponent } from "../../draw/admin-draw-dialog/admin-draw-dialog.component";
import { Draw } from "../../../../shared/types/draw.model";

@Component({
  selector: 'app-admin-fundraising-list',
  templateUrl: './admin-fundraising-list.component.html',
  styleUrls: ['./admin-fundraising-list.component.css'],
})
export class AdminFundraisingListComponent implements OnInit, AfterViewInit {

  fundraisingDataSource = new MatTableDataSource<Fundraising>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  @ViewChild(MatSort) sort!: MatSort;

  selection: SelectionModel<Fundraising> = new SelectionModel<Fundraising>(true, []);

  constructor(
    public dialogFundraising: MatDialog,
    public dialogImportFundraising: MatDialog,
    public dialogDraw: MatDialog,
    private fundraisingService: FundraisingService,
  ) {
  }

  ngOnInit(): void {
    this.fundraisingService.getFundraisings().subscribe(fundraisings => {
      this.fundraisingDataSource.data = fundraisings
    });
  }

  ngAfterViewInit() {
    this.fundraisingDataSource.paginator = this.paginator;
    this.fundraisingDataSource.sort = this.sort;
  }

  isFundraisingDataSource(): boolean {
    return this.fundraisingDataSource.data && this.fundraisingDataSource.data.length > 0;
  }

  openFundraisingAddEditDialog(fundraising?: Fundraising) {
    const dialogRef = this.dialogFundraising.open(AdminFundraisingDialogComponent, {
      data: fundraising
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result != null) {
        const fundraising = result.data;
        if (fundraising.id) {
          this.updateFundraising(result.data);
        } else {
          this.createFundraising(result.data);
        }
      }
    });
  }

  openFundraisingImportDialog() {
    const dialogRef = this.dialogImportFundraising.open(AdminFundraisingImportDialogComponent);

    dialogRef.afterClosed().subscribe(result => {
      if (result != null) {
        this.ngOnInit();
      }
    });
  }

  openDrawDialog(draw?: Draw) {
    const dialogRef = this.dialogDraw.open(AdminDrawDialogComponent, { data: draw});

    dialogRef.afterClosed().subscribe(result => {
      if (result != null) {
        this.ngOnInit();
      }
    });
  }

  createFundraising(fundraisingData: any): void {
    const fundraising: Fundraising = {
      name: fundraisingData.name,
      description: fundraisingData.description,
      tag: fundraisingData.tag,
      status: fundraisingData.status,
      currentSum: fundraisingData.currentSum,
      totalSum: fundraisingData.totalSum,
      startDate: fundraisingData.startDate,
      endDate: fundraisingData.endDate,
    };
    this.fundraisingService.createFundraising(fundraising).subscribe(newFundraising => {
      this.fundraisingDataSource.data = this.fundraisingDataSource.data.concat(newFundraising);
    });
  }

  updateFundraising(fundraisingData: any): void {
    const fundraising: Fundraising = {
      id: fundraisingData.id,
      name: fundraisingData.name,
      description: fundraisingData.description,
      tag: fundraisingData.tag,
      status: fundraisingData.status,
      currentSum: fundraisingData.currentSum,
      totalSum: fundraisingData.totalSum,
      startDate: fundraisingData.startDate,
      endDate: fundraisingData.endDate,
    };
    this.fundraisingService.updateFundraising(fundraising, fundraising.id).subscribe(updatedFundraising => {
        const indexToUpdate = this.fundraisingDataSource.data.findIndex(fundraising => fundraising.id === updatedFundraising.id);
        this.fundraisingDataSource.data[indexToUpdate] = updatedFundraising;
        this.fundraisingDataSource.data = Object.assign([], this.fundraisingDataSource.data);
      },
    );
  }

  deleteFundraisingById(id?: number): void {
    this.fundraisingService.deleteFundraisingById(id).subscribe(() => {
      this.fundraisingDataSource.data = this.fundraisingDataSource.data.filter(fundraising => fundraising.id !== id)
    });
  }

  deleteSelectedFundraisings() {
    const selectedIds = this.selection.selected.map(fundraising => fundraising.id).filter((id): id is number => id !== undefined)
    this.fundraisingService.deleteFundraisingsByIds(selectedIds).subscribe(() => {
      this.fundraisingDataSource.data = this.fundraisingDataSource.data.filter(fundraising => !this.selection.isSelected(fundraising));
      this.selection.clear();
    });
  }

  lotteryFundraising(id?: number) {
    this.fundraisingService.lotteryFundraising(id).subscribe();
  }

  isAllSelected(): boolean {
    const numSelected = this.selection.selected.length;
    const numRows = this.fundraisingDataSource.data.length;
    return numSelected === numRows;
  }

  masterToggle(): void {
    this.isAllSelected()
      ? this.selection.clear()
      : this.fundraisingDataSource.data.forEach(fundraising => this.selection.select(fundraising));
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Completed':
        return 'completed';
      case 'In progress':
        return 'in-progress';
      case 'Not Started':
        return 'not-started';
      default:
        return '';
    }
  }
}
