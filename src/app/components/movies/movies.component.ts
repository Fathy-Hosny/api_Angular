import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Datamovies } from '../../services/datamovies';
import { Recommendation2Component } from '../recommendation2/recommendation2.component';
import { Subscription } from 'rxjs';
import { Imovies } from '../../Interface/imovies';

@Component({
  selector: 'app-movies',
  imports: [Recommendation2Component],
  templateUrl: './movies.component.html',
  styleUrl: './movies.component.css',
})
export class MoviesComponent implements OnInit, OnDestroy {
  MoviesList: Imovies[] = [];
  MoviesSub!: Subscription;
  private readonly datamovies = inject(Datamovies);

  ngOnInit(): void {
    this.getMovies();
  }

  getMovies(): void {
    this.MoviesSub = this.datamovies.getMoviess().subscribe({
      next: (res) => {
     this.MoviesList = res.results;
        console.log(res);
      },
    });
  }
  ngOnDestroy(): void {
    this.MoviesSub?.unsubscribe();
  }
}
