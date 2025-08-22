import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Movie } from '../models/movie';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class MovieService {
  private apiUrl = 'http://localhost:3000/movies';

  constructor(private http: HttpClient) {}

  getMovies(page: number, limit: number, searchTerm?: string): Observable<{movies: Movie[], total: number}> {
    let params: any = {
      _page: page.toString(),
      _limit: limit.toString()
    };
    if (searchTerm) params.q = searchTerm;
    return this.http.get<Movie[]>(this.apiUrl, { params, observe: 'response' })
      .pipe(
        map((resp: HttpResponse<Movie[]>) => {
          const total = Number(resp.headers.get('X-Total-Count')) || 0;
          return { movies: resp.body || [], total };
        })
      );
  }

  getMovieById(id: number): Observable<Movie> {
    return this.http.get<Movie>(`${this.apiUrl}/${id}`);
  }

  addMovie(movie: Movie): Observable<Movie> {
    return this.http.post<Movie>(this.apiUrl, movie);
  }

  deleteMovie(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
