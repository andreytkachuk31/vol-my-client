import { Component, Inject, OnInit, Optional } from '@angular/core';
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { MatSelectChange } from "@angular/material/select";
import { Fundraising } from "../../../../shared/types/fundrising.model";
import { DatePipe } from "@angular/common";

@Component({
  selector: 'app-admin-fundraising-dialog',
  templateUrl: './admin-fundraising-dialog.component.html',
  styleUrls: ['./admin-fundraising-dialog.component.css']
})
export class AdminFundraisingDialogComponent implements OnInit {

  fundraisingForm = new FormGroup({
    id: new FormControl(''),
    name: new FormControl('', Validators.required),
    description: new FormControl(''),
    tag: new FormControl('Військовий'),
    status: new FormControl('Not Started'),
    currentSum: new FormControl({ value: '0', disabled: true }, [Validators.required, Validators.min(0)]),
    totalSum: new FormControl('', [Validators.required, Validators.min(0)]),
    startDate: new FormControl(''),
    endDate: new FormControl(''),
  });

  errors: { [key: string]: string } = {
    name: 'Required',
    totalSum: 'Required and only numbers',
  };

  constructor(
    public dialogRef: MatDialogRef<AdminFundraisingDialogComponent>,
    private datePipe: DatePipe,
    @Optional() @Inject(MAT_DIALOG_DATA) public fundraising: Fundraising,
  ) {
    if (fundraising) {
      this.fundraisingForm.get('currentSum')?.enable();
      this.fundraisingForm.patchValue(fundraising);
    }
  }

  ngOnInit(): void {}

  onSubmit() {
    this.formatDates();

    this.dialogRef.close({ data: this.fundraisingForm.value });
  }

  changeStatus(event: MatSelectChange) {
    const currentSumControl = this.fundraisingForm.get('currentSum');
    if (event.value === 'Not Started') {
      currentSumControl?.setValue('0');
      currentSumControl?.disable();
    } else {
      currentSumControl?.enable();
    }
  }

  isNew(): boolean {
    return !this.fundraisingForm.value.id;
  }

  closeDialog() {
    this.dialogRef.close();
  }

  private formatDates() {
    const startDate = this.fundraisingForm.get('startDate')?.value;
    const endDate = this.fundraisingForm.get('endDate')?.value;

    if (startDate && endDate) {
      this.fundraisingForm.patchValue({
        startDate: this.datePipe.transform(startDate, 'yyyy-MM-dd') || '',
        endDate: this.datePipe.transform(endDate, 'yyyy-MM-dd') || '',
      });
    }
  }
}
