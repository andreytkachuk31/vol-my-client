import { Component, ErrorHandler, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { FundraisingService } from "../../../../shared/services/fundraising/fundraising.service";
import { ImportDetails } from "../../../../shared/types/import.details.model";
import { MatDialogRef } from "@angular/material/dialog";
import { timer } from "rxjs";
import { switchMap, takeUntil } from "rxjs/operators";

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
  isImporting = false;
  errorMessage = '';
  importSummary?: ImportDetails;

  constructor(
    public dialogRef: MatDialogRef<AdminFundraisingImportDialogComponent>,
    public fundraisingService: FundraisingService,
    private errorHandler: ErrorHandler,
  ) {
  }

  ngOnInit(): void {
  }

  chooseFile(event: Event) {
    this.file = (event.target as HTMLInputElement)?.files?.[0];
  }

  onSubmit() {
    if (this.file && !this.isImporting) {
      this.isImporting = true;
      this.errorMessage = '';
      this.progress = 0;
      this.fundraisingService.importFundraisings(this.file).pipe(
        takeUntil(this.dialogRef.beforeClosed())
      ).subscribe({
        next: (importId: string) => this.pollImportStatus(importId),
        error: (error) => this.handleImportError(error, 'Unable to start the import. Please try again.'),
      });
    }
  }

  closeDialog(status?: string) {
    this.dialogRef.close(status ? { data: status } : {});
  }

  private pollImportStatus(importId: string) {
    timer(1000).pipe(
      switchMap(() => this.fundraisingService.getFundraisingImportStatus(importId)),
      takeUntil(this.dialogRef.beforeClosed()),
    ).subscribe({
      next: (importDetails: ImportDetails) => {
        this.progress = importDetails.progress;
        if (importDetails.status === 'SUCCESS') {
          this.isImporting = false;
          this.importSummary = importDetails;
        } else if (importDetails.status === 'FAILED') {
          this.isImporting = false;
          this.closeDialog(importDetails.status);
        } else {
          this.pollImportStatus(importId);
        }
      },
      error: (error) => this.handleImportError(
        error,
        'Unable to check import status. The import may still be running or completed; verify its result before importing again.'
      ),
    });
  }

  private handleImportError(error: unknown, message: string): void {
    this.isImporting = false;
    this.errorMessage = message;
    this.errorHandler.handleError(error);
  }
}
