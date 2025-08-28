import {
  IsBoolean,
  IsInt,
  IsOptional,
  IsString,
  Min,
  Max,
  IsEnum,
} from "class-validator";
import { PartialType } from "@nestjs/mapped-types";
import { CreateBookDto, ValidGenres } from "./create-book.dto";

export class UpdateBookDto extends PartialType(CreateBookDto) {}
