import { BooksService } from "src/books/books.service";
import { Test, TestingModule } from "@nestjs/testing";
import { ConflictException, NotFoundException } from "@nestjs/common";
import { CreateBookDto, ValidGenres } from "src/books/dto/create-book.dto";
import { UpdateBookDto } from "src/books/dto/update-book.dto";

describe("BooksService", () => {
  let service: BooksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BooksService],
    }).compile();

    service = module.get<BooksService>(BooksService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("findAll", () => {
    it("should return all books", () => {
      const result = service.findAll();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(0);
    });

    it("should return empty array if no matches found", () => {
      const result = service.findAll("nonExistentGenre");
      expect(result).toEqual([]);
    });
  });

  describe("findOne", () => {
    it("should throw NotFoundException for non-existent ID", () => {
      expect(() => service.findOne(999)).toThrow(NotFoundException);
      expect(() => service.findOne(999)).toThrow("Book with ID 999 not found");
    });

    it("should throw NotFoundException for invalid ID", () => {
      expect(() => service.findOne(-1)).toThrow(NotFoundException);
    });
  });

  describe("create", () => {
    it("should create a new book with auto-generated ID", () => {
      const createBookDto: CreateBookDto = {
        title: "Test Book",
        author: "Test Author",
        year: 2023,
        genre: ValidGenres.Fantasy,
      };

      const result = service.create(createBookDto);

      expect(result.id).toBe(1);
      expect(result.title).toBe(createBookDto.title);
      expect(result.isAvailable).toBe(true);
    });

    it("should create a book with specific availability", () => {
      const createBookDto: CreateBookDto = {
        title: "Test Book",
        author: "Test Author",
        year: 2023,
        genre: ValidGenres.Fantasy,
        isAvailable: false,
      };

      const result = service.create(createBookDto);
      expect(result.isAvailable).toBe(false);
    });
  });

  describe("update", () => {
    it("should update an existing book", () => {
      const updateBookDto: UpdateBookDto = {
        title: "Updated Title",
        isAvailable: false,
      };

      const createBookDto: CreateBookDto = {
        title: "Test Book",
        author: "Test Author",
        year: 2023,
        genre: ValidGenres.Fantasy,
        isAvailable: false,
      };

      service.create(createBookDto);

      const result = service.update(1, updateBookDto);

      expect(result.title).toBe("Updated Title");
      expect(result.isAvailable).toBe(false);
    });

    it("should throw NotFoundException when updating non-existent book", () => {
      const updateBookDto: UpdateBookDto = { title: "Updated" };

      expect(() => service.update(999, updateBookDto)).toThrow(
        NotFoundException,
      );
      expect(() => service.update(999, updateBookDto)).toThrow(
        "Book with ID 999 not found",
      );
    });

    it("should handle partial updates", () => {
      const updateBookDto: UpdateBookDto = { year: 2023 };

      const createBookDto: CreateBookDto = {
        title: "Test Book",
        author: "Test Author",
        year: 2023,
        genre: ValidGenres.Fantasy,
        isAvailable: false,
      };

      service.create(createBookDto);

      const result = service.update(1, updateBookDto);
      expect(result.year).toBe(2023);
    });
  });

  describe("remove", () => {
    it("should delete an existing book", () => {
      const createBookDto: CreateBookDto = {
        title: "Test Book",
        author: "Test Author",
        year: 2023,
        genre: ValidGenres.Fantasy,
        isAvailable: true,
      };

      service.create(createBookDto);

      const initialCount = service.findAll().length;
      service.remove(1);
      const finalCount = service.findAll().length;

      expect(finalCount).toBe(initialCount - 1);
      expect(() => service.findOne(1)).toThrow(NotFoundException);
    });

    it("should throw NotFoundException when deleting non-existent book", () => {
      expect(() => service.remove(999)).toThrow(NotFoundException);
    });

    it("should throw ConflictException when deleting borrowed book", () => {
      const borrowedBook = service.create({
        title: "Borrowed Book",
        author: "Test Author",
        year: 2023,
        genre: ValidGenres.Fantasy,
        isAvailable: false,
      });

      expect(() => service.remove(borrowedBook.id)).toThrow(ConflictException);
      expect(() => service.remove(borrowedBook.id)).toThrow(
        "The book Borrowed Book is not available",
      );
    });
  });
});
