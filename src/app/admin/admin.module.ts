import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatSidenavModule } from '@angular/material/sidenav';
import { AdminComponent } from './admin.component';
import { RouterModule, Routes } from '@angular/router';
import { AdminHeaderComponent } from './components/layout/admin-header/admin-header.component';
import { AdminFooterComponent } from './components/layout/admin-footer/admin-footer.component';
import {
  AdminFundraisingListComponent
} from './components/fundraising/admin-fundraising-list/admin-fundraising-list.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AdminDonorListComponent } from './components/donor/admin-donor-list/admin-donor-list.component';
import { AdminSidebarComponent } from './components/layout/admin-sidebar/admin-sidebar.component';
import { MatListModule } from "@angular/material/list";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatIconModule } from "@angular/material/icon";
import { MatButtonModule } from "@angular/material/button";
import { MatTableModule } from "@angular/material/table";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { FlexLayoutModule } from "@angular/flex-layout";
import { MatDialogModule } from "@angular/material/dialog";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatProgressBarModule } from "@angular/material/progress-bar";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import {
  AdminFundraisingImportDialogComponent
} from './components/fundraising/admin-fundraising-import-dialog/admin-fundraising-import-dialog.component';
import {
  AdminFundraisingDialogComponent
} from './components/fundraising/admin-fundraising-dialog/admin-fundraising-dialog.component';
import { AdminDrawDialogComponent } from './components/draw/admin-draw-dialog/admin-draw-dialog.component';
import { AdminStatisticsComponent } from './components/statistics/admin-statistics.component';
import { MatPaginatorModule } from "@angular/material/paginator";
import { MatSortModule } from "@angular/material/sort";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatNativeDateModule } from "@angular/material/core";

const appRoutes: Routes = [
  {
    path: '',
    component: AdminComponent,
    children: [
      {
        path: '',
        component: AdminFundraisingListComponent,
      },
      {
        path: 'fundraisings',
        component: AdminFundraisingListComponent,
      },
      {
        path: 'donors',
        component: AdminDonorListComponent,
      },
      {
        path: 'statistics',
        component: AdminStatisticsComponent,
      },
    ],
  },
];

@NgModule({
  declarations: [
    AdminComponent,
    AdminHeaderComponent,
    AdminSidebarComponent,
    AdminFooterComponent,
    AdminFundraisingListComponent,
    AdminFundraisingDialogComponent,
    AdminFundraisingImportDialogComponent,
    AdminDonorListComponent,
    AdminDrawDialogComponent,
    AdminStatisticsComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(appRoutes),
    FlexLayoutModule,
    MatSidenavModule,
    MatListModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatTableModule,
    MatCheckboxModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatProgressBarModule,
    MatPaginatorModule,
    MatSortModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  providers: [
    DatePipe
  ]
})
export class AdminModule {
}
