import { Component, OnInit, OnDestroy } from '@angular/core';
import { Movie } from '../../models/movie';
import { MovieService } from '../../services/movie.service';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import {RouterModule} from '@angular/router';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-movie-list',
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.css'],
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
})
export class MovieListComponent implements OnInit, OnDestroy {
  movies: Movie[] = [];
  page = 1;
  limit = 12;
  total = 0;
  totalPages = 1;
  searchControl = new FormControl('');
  private sub?: Subscription;

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.loadMovies();

    this.sub = this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(term => {
        this.page = 1;
        return this.movieService.getMovies(this.page, this.limit, term ?? undefined);
      })

    ).subscribe(res => {
      this.movies = res.movies;
      this.total = res.total;
      this.totalPages = Math.ceil(this.total / this.limit);
    });
  }

  loadMovies(): void {
    this.movieService.getMovies(this.page, this.limit).subscribe(res => {
      this.movies = res.movies;
      this.total = res.total;
      this.totalPages = Math.ceil(this.total / this.limit);
    });
  }

  nextPage(): void {
    if (this.page < this.totalPages) {
      this.page++;
      this.loadMovies();
    }
  }

  previousPage(): void {
    if (this.page > 1) {
      this.page--;
      this.loadMovies();
    }
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}

