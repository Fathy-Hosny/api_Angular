import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Imovies } from '../../Interface/imovies';
import { Subscription } from 'rxjs';
import { Datamovies } from '../../services/datamovies';

@Component({
  selector: 'app-recommendation2',
  imports: [],
  templateUrl: './recommendation2.component.html',
  styleUrl: './recommendation2.component.css'
})

export class Recommendation2Component implements OnInit, OnDestroy {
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
