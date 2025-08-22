export interface Movie {
  id?: number;
  title: string;
  director: string;
  releaseYear: number;
  genre?: string;
  synopsis?: string;
  posterUrl?: string;
}
