import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { Book } from "./entities/book.entity";
import { CreateBookDto } from "./dto/create-book.dto";
import { UpdateBookDto } from "./dto/update-book.dto";

@Injectable()
export class BooksService {
  private books: Book[] = [];
  private nextId = 1;

  constructor() {}

  findAll(genre?: string): Book[] {
    let filteredBooks = [...this.books];

    if (genre) {
      filteredBooks = filteredBooks.filter((book) =>
        book.genre.toLowerCase().includes(genre.toLowerCase()),
      );
    }

    return filteredBooks;
  }

  findOne(id: number): Book {
    const book = this.books.find((book) => book.id === id);
    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    return book;
  }

  create(createBookDto: CreateBookDto): Book {
    const newBook: Book = {
      id: this.nextId++,
      ...createBookDto,
      isAvailable:
        createBookDto.isAvailable !== undefined
          ? createBookDto.isAvailable
          : true,
    };
    this.books.push(newBook);
    return newBook;
  }

  update(id: number, updateBookDto: UpdateBookDto): Book {
    const index = this.books.findIndex((book) => book.id === id);

    if (index === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    this.books[index] = { ...this.books[index], ...updateBookDto };

    return this.books[index];
  }

  remove(id: number): void {
    const book = this.findOne(id);

    if (!book.isAvailable) {
      throw new ConflictException(`The book ${book.title} is not available`);
    }

    const index = this.books.findIndex((book) => book.id === id);
    this.books.splice(index, 1);
  }
}
