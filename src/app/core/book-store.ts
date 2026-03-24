// src/app/core/book-store.ts

import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class BookStore {
  /*
    STATE LOGIC:
    I use Angular Signals here to create reactive state that can be shared 
    across multiple components (like the list view and the detail view).
   */

  // Signal to track the ID of the currently viewed book. Defaults to null.
  readonly selectedBookId = signal<number | null>(null);

  // Signal to track an array of book IDs that the user has favorited. Defaults to an empty array.
  readonly favoriteIds = signal<number[]>([]);

  /**
   * COMPUTED STATE:
   * Automatically derives the total count of favorites whenever the favoriteIds array changes.
   */
  readonly favoriteCount = computed(() => this.favoriteIds().length);

  /**
   * Updates the currently selected book ID.
   * @param id The ID of the book, or null to clear the selection.
   */
  setSelectedBook(id: number | null) {
    this.selectedBookId.set(id);
  }

  /**
   * Toggles a book's favorite status. 
   * If the ID is already in the array, it removes it. If not, it adds it.
   * @param id The ID of the book to toggle.
   */
  toggleFavorite(id: number) {
    const currentFavorites = this.favoriteIds();
    
    if (currentFavorites.includes(id)) {
      // Immutable update: Filter out the ID if it already exists
      this.favoriteIds.set(currentFavorites.filter(favId => favId !== id));
    } else {
      // Immutable update: Create a new array with the new ID added
      this.favoriteIds.set([...currentFavorites, id]);
    }
  }
}