import { Component, OnInit } from '@angular/core';
import { Product } from '../../../shared/types/product.model';


@Component({
  selector: 'app-products',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css'],
})
export class ProductListComponent implements OnInit {

  products: Array<Product> = [];

  constructor() {}

  ngOnInit(): void {
    this.products.push(
      {
        name: 'Mavic 3',
        image: 'https://dji-official-fe.djicdn.com/cms/uploads/3f953b382abf679144358de6bdc84ac9.png',
        tag: 'DJI',
      },
      {
        name: 'Mavic 3 Classic',
        image: 'https://dji-official-fe.djicdn.com/cms/uploads/3f953b382abf679144358de6bdc84ac9.png',
        tag: 'DJI',
      },
    );
  }
}
