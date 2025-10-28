import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { PostService } from '../services/header';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css'
})

export class Header implements OnInit {
  private postService = inject(PostService); // 1
  posts: any = []; //2

  ngOnInit(): void {
    this.loadPosts(); // 7
  }

  loadPosts() {
    this.postService.getPosts() // 3
    .subscribe((posts: any) => { // 4
      console.log(posts); // 5
      this.posts = posts; // 6
    });
  }
}