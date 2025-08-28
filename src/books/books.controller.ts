import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseArrayPipe,
  Patch,
  Post,
  Query,
} from "@nestjs/common";
import { BooksService } from "./books.service";
import { Book } from "./entities/book.entity";
import { CreateBookDto } from "./dto/create-book.dto";
import { UpdateBookDto } from "./dto/update-book.dto";

@Controller("books")
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(@Query("genre") genre?: string): Book[] {
    return this.booksService.findAll(genre);
  }

  @Get(":id")
  findOne(@Param("id") id: string): Book {
    return this.booksService.findOne(+id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createBookDto: CreateBookDto): Book {
    return this.booksService.create(createBookDto);
  }

  @Patch(":id")
  @HttpCode(HttpStatus.OK)
  update(@Param("id") id: string, @Body() updateBookDto: UpdateBookDto): Book {
    return this.booksService.update(+id, updateBookDto);
  }

  @Delete(":id")
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param("id") id: string) {
    return this.booksService.remove(+id);
  }

  @Delete()
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteMultiple(
    @Query(
      "ids",
      new ParseArrayPipe({
        items: Number,
        separator: ",",
        optional: false,
        exceptionFactory: () =>
          new BadRequestException("Paramater ids is mandatory"),
      }),
    )
    ids: number[],
  ): void {
    ids.forEach((id) => this.booksService.remove(+id));
  }
}
