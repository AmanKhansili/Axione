import { Component, inject, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Api } from '../../services/api';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [RouterLink, DatePipe],
  templateUrl: './blog.html',
  styleUrl: './blog.scss',
})
export class Blog implements OnInit {
  private api = inject(Api);

  blogs: any[] = [];
  loading = true;

  // Pagination
  currentPage = 1;
  blogsPerPage = 6;

  ngOnInit() {
    this.getBlogs();
  }

  getBlogs() {
    this.api.getBlogs().subscribe({
      next: (response: any) => {
        this.blogs = response;
        this.loading = false;
      },

      error: (error) => {
        console.error('Blog Error:', error);
        this.blogs = [];
        this.loading = false;
      },
    });
  }

  get totalPages(): number {
    return Math.ceil(this.blogs.length / this.blogsPerPage);
  }

  get paginatedBlogs(): any[] {
    const startIndex = (this.currentPage - 1) * this.blogsPerPage;

    return this.blogs.slice(startIndex, startIndex + this.blogsPerPage);
  }

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages) {
      return;
    }

    this.currentPage = page;

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.scrollToBlogs();
    }
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.scrollToBlogs();
    }
  }

  private scrollToBlogs() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
}
