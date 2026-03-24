// src/app/features/book-detail/book-detail.ts

import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BookService, Book } from '../../core/book';
import { BookStore } from '../../core/book-store';

@Component({
  selector: 'app-book-detail',
  standalone: true, // Required for modern Angular components
  imports: [CommonModule, RouterLink], // RouterLink allows me to add a 'Back' button
  templateUrl: './book-detail.html',
  styleUrl: './book-detail.scss',
})
export class BookDetail implements OnInit {
  // Injecting our required services
  private route = inject(ActivatedRoute);
  private bookService = inject(BookService);
  bookStore = inject(BookStore);

  // Component-level state signals
  book = signal<Book | null>(null);
  loading = signal(true);
  error = signal('');

  ngOnInit(): void {
    // 1. Grab the 'id' parameter from the URL (e.g., /books/2)
    const idParam = this.route.snapshot.paramMap.get('id');
    
    if (idParam) {
      const bookId = Number(idParam);
      
      // 2. Update the global state so the app knows which book is currently selected
      this.bookStore.setSelectedBook(bookId);

      // 3. Expected future call to getBook(id) to fetch the data from the fake backend
      this.bookService.getBook(bookId).subscribe({
        next: (data) => {
          this.book.set(data);
          this.loading.set(false);
        },
        error: (err) => {
          console.error(err);
          this.error.set('Could not load book details.');
          this.loading.set(false);
        }
      });
    } else {
      this.error.set('No book ID provided in the URL.');
      this.loading.set(false);
    }
  }
}