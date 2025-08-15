import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/home/home.component').then(m => m.HomeComponent),title:'Home'
  },
    {
    path: 'home',
    loadComponent: () =>
      import('./components/home/home.component').then(m => m.HomeComponent),title:'Home'
  },
  {
    path: 'movies',
    loadComponent: () =>
      import('./components/movies/movies.component').then(m => m.MoviesComponent),title:'Movies'
  },
  {
    path: 'product',
    loadComponent: () =>
      import('./components/product/product.component').then(m => m.ProductComponent),title:'Product'
  },
  {
    path: '**',
    loadComponent: () =>
      import('./components/notfound/notfound').then(m => m.Notfound),title:'ERROR404'
  }
];
