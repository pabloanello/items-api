import { ValidGenres } from "../dto/create-book.dto";

export class Book {
  id: number;
  title: string;
  author: string;
  year: number;
  genre: ValidGenres;
  isAvailable: boolean;

  constructor(partial: Partial<Book>) {
    Object.assign(this, partial);
  }
}
