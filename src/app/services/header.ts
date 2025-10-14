import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

const BASE_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=10'; // 1

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private http = inject(HttpClient); // 2

  constructor() { }

  getPosts() { // 3
    return this.http.get(BASE_URL); // 4
  }
}