import { HttpClientModule } from '@angular/common/http';
import {MovieListComponent} from './components/movie-list/movie-list.component';
import {NgModule} from '@angular/core';

@NgModule({
  declarations: [
    // autres composants

  ],
  imports: [
    // autres modules
    HttpClientModule,
    MovieListComponent
  ]
})
export class AppModule {}
