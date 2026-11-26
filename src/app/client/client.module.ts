import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { CategoryListComponent } from './components/category-list/category-list.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { FundraisingListComponent } from './components/fundraising-list/fundraising-list.component';
import { FundrisingDetailComponent } from './components/fundrising-detail/fundrising-detail.component';
import { ProductDetailComponent } from './components/product-detail/product-detail.component';
import { RouterModule, Routes } from '@angular/router';
import { ClientComponent } from './client.component';

const appRoutes: Routes = [
  {
    path: '',
    component: ClientComponent,
    children: [
      {
        path: '',
        component: CategoryListComponent,
      },
      {
        path: 'product-list',
        component: ProductListComponent,
      },
      {
        path: 'product-detail',
        component: ProductDetailComponent,
      },
      {
        path: 'fundraising-list',
        component: FundraisingListComponent,
      },
      {
        path: 'fundrising-detail',
        component: FundrisingDetailComponent,
      },
    ]
  },
]

@NgModule({
  declarations: [
    ClientComponent,
    HeaderComponent,
    FooterComponent,
    CategoryListComponent,
    ProductListComponent,
    FundraisingListComponent,
    FundrisingDetailComponent,
    ProductDetailComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(appRoutes),
  ],
})
export class ClientModule {}
