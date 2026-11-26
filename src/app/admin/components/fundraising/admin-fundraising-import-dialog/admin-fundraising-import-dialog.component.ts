import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { FundraisingService } from "../../../../shared/services/fundraising/fundraising.service";
import { ImportDetails } from "../../../../shared/types/import.details.model";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: 'app-admin-fundraising-import-dialog',
  templateUrl: './admin-fundraising-import-dialog.component.html',
  styleUrls: ['./admin-fundraising-import-dialog.component.css']
})
export class AdminFundraisingImportDialogComponent implements OnInit {

  fundraisingImportForm: FormGroup = new FormGroup({
    file: new FormControl('', Validators.required)
  });

  file?: File;

  progress = 0;

  constructor(
    public dialogRef: MatDialogRef<AdminFundraisingImportDialogComponent>,
    public fundraisingService: FundraisingService,
  ) {
  }

  ngOnInit(): void {
  }

  chooseFile(event: Event) {
    this.file = (event.target as HTMLInputElement)?.files?.[0];
  }

  onSubmit() {
    if (this.file) {
      this.fundraisingService.importFundraisings(this.file).subscribe((importId: string) => {
        this.pollImportStatus(importId);
      });
    }
  }

  closeDialog(status?: string) {
    this.dialogRef.close(status ? { data: status } : {});
  }

  private pollImportStatus(importId: string) {
    const interval = setInterval(() => {
      this.fundraisingService.getFundraisingImportStatus(importId).subscribe((importDetails: ImportDetails) => {
        this.progress = importDetails.progress;
        if (importDetails.status == 'SUCCESS' || importDetails.status == 'FAILED') {
          clearInterval(interval);
          this.closeDialog(importDetails.status);
        }
      });
    }, 1000)
  }
}
