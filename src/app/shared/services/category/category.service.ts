import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category } from '../../types/category.model';

@Injectable({ providedIn: 'root' })
export class CategoryService {

  private readonly CATEGORY_LIST = './assets/category-list.json';

  constructor(
    private readonly http: HttpClient,
  ) {}

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(this.CATEGORY_LIST);
  }
}
