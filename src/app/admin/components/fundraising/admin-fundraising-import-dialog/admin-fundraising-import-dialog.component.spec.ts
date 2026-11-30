import { CommonModule } from '@angular/common';
import { ErrorHandler } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { FlexLayoutModule } from '@angular/flex-layout';
import { Subject, of, throwError } from 'rxjs';
import { AdminFundraisingListComponent } from '../admin-fundraising-list/admin-fundraising-list.component';
import { FundraisingService } from '../../../../shared/services/fundraising/fundraising.service';
import { ImportDetails } from '../../../../shared/types/import.details.model';
import { AdminFundraisingImportDialogComponent } from './admin-fundraising-import-dialog.component';

describe('AdminFundraisingImportDialogComponent', () => {
  let component: AdminFundraisingImportDialogComponent;
  let fixture: ComponentFixture<AdminFundraisingImportDialogComponent>;
  let fundraisingService: jasmine.SpyObj<FundraisingService>;
  let dialogRef: jasmine.SpyObj<MatDialogRef<AdminFundraisingImportDialogComponent>>;
  let errorHandler: jasmine.SpyObj<ErrorHandler>;
  let dialogClosing: Subject<void>;

  const importId = 'import-42';

  function details(status: string, values: Partial<ImportDetails> = {}): ImportDetails {
    return {
      importId: 42,
      status,
      progress: status === 'SUCCESS' ? 100 : 50,
      totalRecords: 0,
      successfulRecords: 0,
      failedRecords: 0,
      ...values,
    };
  }

  function startImport(): void {
    component.file = new File(['fundraising data'], 'fundraisings.xlsx');
    // The test uses a mock file selection rather than assigning to the browser's
    // read-only file input value.
    component.fundraisingImportForm.get('file')!.setErrors(null);
    fundraisingService.importFundraisings.and.returnValue(of(importId));
    fixture.detectChanges();
    (fixture.nativeElement.querySelector('button[type="submit"]') as HTMLButtonElement).click();
    fixture.detectChanges();
  }

  function textContent(): string {
    return (fixture.nativeElement as HTMLElement).textContent || '';
  }

  beforeEach(async () => {
    fundraisingService = jasmine.createSpyObj<FundraisingService>(
      'FundraisingService',
      ['importFundraisings', 'getFundraisingImportStatus', 'getFundraisings'],
    );
    dialogRef = jasmine.createSpyObj<MatDialogRef<AdminFundraisingImportDialogComponent>>(
      'MatDialogRef',
      ['close', 'beforeClosed'],
    );
    dialogClosing = new Subject<void>();
    dialogRef.beforeClosed.and.returnValue(dialogClosing.asObservable());
    errorHandler = jasmine.createSpyObj<ErrorHandler>('ErrorHandler', ['handleError']);

    await TestBed.configureTestingModule({
      declarations: [AdminFundraisingImportDialogComponent],
      imports: [
        CommonModule,
        ReactiveFormsModule,
        FlexLayoutModule,
        MatButtonModule,
        MatIconModule,
        MatProgressBarModule,
      ],
      providers: [
        { provide: FundraisingService, useValue: fundraisingService },
        { provide: MatDialogRef, useValue: dialogRef },
        { provide: ErrorHandler, useValue: errorHandler },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminFundraisingImportDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('does not show a summary while polling an in-progress import', fakeAsync(() => {
    const interim = details('IN_PROGRESS', {
      progress: 35,
      totalRecords: 91,
      successfulRecords: 77,
      failedRecords: 14,
    });
    fundraisingService.getFundraisingImportStatus.and.returnValue(of(interim));
    startImport();

    tick(1000);
    fixture.detectChanges();

    expect(fundraisingService.getFundraisingImportStatus).toHaveBeenCalledOnceWith(importId);
    expect(component.importSummary).toBeUndefined();
    expect(textContent()).toContain('Import fundraisings');
    expect(textContent()).not.toContain('Import summary');
    expect(textContent()).not.toContain('Total records processed:');
    dialogClosing.next();
  }));

  it('renders the exact counts from the terminal success response, not interim counts', fakeAsync(() => {
    fundraisingService.getFundraisingImportStatus.and.returnValues(
      of(details('IN_PROGRESS', {
        progress: 70,
        totalRecords: 800,
        successfulRecords: 700,
        failedRecords: 100,
      })),
      of(details('SUCCESS', {
        progress: 100,
        totalRecords: 13,
        successfulRecords: 9,
        failedRecords: 4,
      })),
    );
    startImport();

    tick(1000);
    fixture.detectChanges();
    expect(textContent()).not.toContain('Import summary');

    tick(1000);
    fixture.detectChanges();

    expect(textContent()).toContain('Import summary');
    expect(textContent()).toContain('Total records processed: 13');
    expect(textContent()).toContain('Successfully imported records: 9');
    expect(textContent()).toContain('Failed records: 4');
    expect(textContent()).not.toContain('800');
    expect(component.isImporting).toBeFalse();
  }));

  it('renders zero values in the successful import summary', fakeAsync(() => {
    fundraisingService.getFundraisingImportStatus.and.returnValue(
      of(details('SUCCESS', { totalRecords: 0, successfulRecords: 0, failedRecords: 0 })),
    );
    startImport();

    tick(1000);
    fixture.detectChanges();

    expect(textContent()).toContain('Total records processed: 0');
    expect(textContent()).toContain('Successfully imported records: 0');
    expect(textContent()).toContain('Failed records: 0');
  }));

  it('closes with the failed status and never displays a success summary for a failed import', fakeAsync(() => {
    fundraisingService.getFundraisingImportStatus.and.returnValue(
      of(details('FAILED', { progress: 100, totalRecords: 5, successfulRecords: 2, failedRecords: 3 })),
    );
    startImport();

    tick(1000);
    fixture.detectChanges();
    tick(5000);

    expect(component.importSummary).toBeUndefined();
    expect(textContent()).not.toContain('Import summary');
    expect(dialogRef.close).toHaveBeenCalledOnceWith({ data: 'FAILED' });
    expect(fundraisingService.getFundraisingImportStatus).toHaveBeenCalledOnceWith(importId);
  }));

  it('shows a start-request error without showing a summary', () => {
    const requestError = new Error('start request failed');
    fundraisingService.importFundraisings.and.returnValue(throwError(() => requestError));
    component.file = new File(['fundraising data'], 'fundraisings.xlsx');
    component.fundraisingImportForm.get('file')!.setErrors(null);
    fixture.detectChanges();

    (fixture.nativeElement.querySelector('button[type="submit"]') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(component.importSummary).toBeUndefined();
    expect(textContent()).toContain('Unable to start the import. Please try again.');
    expect(textContent()).not.toContain('Import summary');
    expect(errorHandler.handleError).toHaveBeenCalledOnceWith(requestError);
  });

  it('shows a status-request error and stops polling without offering a status retry', fakeAsync(() => {
    const requestError = new Error('status request failed');
    fundraisingService.getFundraisingImportStatus.and.returnValue(throwError(() => requestError));
    startImport();

    tick(1000);
    fixture.detectChanges();

    expect(component.importSummary).toBeUndefined();
    expect(textContent()).toContain('Unable to check import status.');
    expect(textContent()).toContain('verify its result before importing again.');
    expect(textContent()).not.toContain('Retry status check');
    expect(textContent()).not.toContain('Import summary');
    expect(component.isImporting).toBeFalse();
    expect(errorHandler.handleError).toHaveBeenCalledOnceWith(requestError);
    tick(5000);
    expect(fundraisingService.getFundraisingImportStatus).toHaveBeenCalledOnceWith(importId);
  }));

  it('stops polling after a terminal success response', fakeAsync(() => {
    fundraisingService.getFundraisingImportStatus.and.returnValue(
      of(details('SUCCESS', { totalRecords: 2, successfulRecords: 2, failedRecords: 0 })),
    );
    startImport();

    tick(1000);
    fixture.detectChanges();
    tick(5000);

    expect(fundraisingService.getFundraisingImportStatus).toHaveBeenCalledOnceWith(importId);
  }));

  it('stops polling when the dialog starts closing', fakeAsync(() => {
    fundraisingService.getFundraisingImportStatus.and.returnValue(of(details('IN_PROGRESS')));
    startImport();

    tick(1000);
    expect(fundraisingService.getFundraisingImportStatus).toHaveBeenCalledTimes(1);

    dialogClosing.next();
    tick(5000);

    expect(fundraisingService.getFundraisingImportStatus).toHaveBeenCalledTimes(1);
  }));

  it('waits for a status response before scheduling another request', fakeAsync(() => {
    const response = new Subject<ImportDetails>();
    fundraisingService.getFundraisingImportStatus.and.returnValues(response, of(details('SUCCESS')));
    startImport();

    tick(5000);
    expect(fundraisingService.getFundraisingImportStatus).toHaveBeenCalledTimes(1);

    response.next(details('IN_PROGRESS'));
    response.complete();
    tick(999);
    expect(fundraisingService.getFundraisingImportStatus).toHaveBeenCalledTimes(1);
    tick(1);
    expect(fundraisingService.getFundraisingImportStatus).toHaveBeenCalledTimes(2);
  }));

  it('ignores a pending status response after the dialog starts closing', fakeAsync(() => {
    const response = new Subject<ImportDetails>();
    fundraisingService.getFundraisingImportStatus.and.returnValue(response);
    startImport();
    tick(1000);

    dialogClosing.next();
    response.next(details('SUCCESS', { totalRecords: 3, successfulRecords: 3 }));
    tick(5000);

    expect(component.importSummary).toBeUndefined();
    expect(fundraisingService.getFundraisingImportStatus).toHaveBeenCalledTimes(1);
  }));

  it('closes with an empty result when the user cancels', () => {
    const cancelButton = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('button'),
    ).find(button => button.textContent?.includes('Cancel')) as HTMLButtonElement;

    cancelButton.click();

    expect(dialogRef.close).toHaveBeenCalledOnceWith({});
  });

  it('closes a successful summary with its status', fakeAsync(() => {
    fundraisingService.getFundraisingImportStatus.and.returnValue(
      of(details('SUCCESS', { totalRecords: 1, successfulRecords: 1, failedRecords: 0 })),
    );
    startImport();
    tick(1000);
    fixture.detectChanges();

    const closeButton = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('button'),
    ).find(button => button.textContent?.trim() === 'Close') as HTMLButtonElement;
    closeButton.click();

    expect(dialogRef.close).toHaveBeenCalledOnceWith({ data: 'SUCCESS' });
  }));

  it('refreshes the fundraising list after the import dialog returns a result', () => {
    const closed = new Subject<{ data: string } | null>();
    const importDialog = jasmine.createSpyObj<MatDialog>('MatDialog', ['open']);
    const ref = jasmine.createSpyObj<MatDialogRef<AdminFundraisingImportDialogComponent>>('MatDialogRef', ['afterClosed']);
    ref.afterClosed.and.returnValue(closed.asObservable());
    importDialog.open.and.returnValue(ref);
    const service = jasmine.createSpyObj<FundraisingService>('FundraisingService', ['getFundraisings']);
    service.getFundraisings.and.returnValue(of([]));
    const list = new AdminFundraisingListComponent({} as MatDialog, importDialog, {} as MatDialog, service);

    list.openFundraisingImportDialog();
    closed.next({ data: 'SUCCESS' });

    expect(service.getFundraisings).toHaveBeenCalledTimes(1);
  });

  it('does not refresh the fundraising list when the dialog closes without a result', () => {
    const closed = new Subject<{ data: string } | null>();
    const importDialog = jasmine.createSpyObj<MatDialog>('MatDialog', ['open']);
    const ref = jasmine.createSpyObj<MatDialogRef<AdminFundraisingImportDialogComponent>>('MatDialogRef', ['afterClosed']);
    ref.afterClosed.and.returnValue(closed.asObservable());
    importDialog.open.and.returnValue(ref);
    const service = jasmine.createSpyObj<FundraisingService>('FundraisingService', ['getFundraisings']);
    const list = new AdminFundraisingListComponent({} as MatDialog, importDialog, {} as MatDialog, service);

    list.openFundraisingImportDialog();
    closed.next(null);

    expect(service.getFundraisings).not.toHaveBeenCalled();
  });
});
