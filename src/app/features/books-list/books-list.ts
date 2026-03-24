

//src/app/features/books-list/books-list.ts:

import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookService, Book } from '../../core/book';

@Component({
  selector: 'app-books-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h1>Books</h1>

    <div *ngIf="loading()">Loading books...</div>
    <div *ngIf="error()">{{ error() }}</div>

    <ul *ngIf="!loading() && books().length > 0">
      <li *ngFor="let book of books()">
        <a [routerLink]="['/books', book.id]">
          {{ book.title }} by {{ book.author }}
        </a>
      </li>
    </ul>
  `
})
export class BooksListComponent implements OnInit {
  private bookService = inject(BookService);

  books = signal<Book[]>([]);
  loading = signal(true);
  error = signal('');

  ngOnInit(): void {
    this.bookService.getBooks().subscribe({
      next: data => {
        this.books.set(data);
        this.loading.set(false);
      },
      error: err => {
        console.error(err);
        this.error.set('Could not load books');
        this.loading.set(false);
      }
    });
  }
}
