// app.routes.ts 

import { Routes } from '@angular/router';
import { BooksListComponent } from './features/books-list/books-list';
import { BookDetail as BookDetailComponent } from './features/book-detail/book-detail';

export const routes: Routes = [
  { path: '', redirectTo: 'books', pathMatch: 'full' },
  { path: 'books', component: BooksListComponent },
  { path: 'books/:id', component: BookDetailComponent },
  { path: '**', redirectTo: 'books' }
];
