import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';

@Injectable({
  providedIn: 'root'
})
export class InMemoryDataService implements InMemoryDbService {

  createDb() {
    const books = [
      {
        id: 1,
        title: 'Clean Code',
        author: 'Robert C Martin',
        description: 'Guide to writing clean code',
        genre: 'Programming',
        year: 2008
      },
      {
        id: 2,
        title: 'Atomic Habits',
        author: 'James Clear',
        description: 'Building better habits',
        genre: 'Self Improvement',
        year: 2018
      }
    ];

    return { books };
  }

  genId(books: any[]): number {
    return books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1;
  }
}