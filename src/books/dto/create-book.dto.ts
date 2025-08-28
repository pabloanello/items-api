import {
  IsBoolean,
  IsInt,
  IsOptional,
  IsString,
  Min,
  Max,
  IsEnum,
} from "class-validator";

export enum ValidGenres {
  Fantasy = "Fantasy",
  ScienceFiction = "Science Fiction",
  Mystery = "Mystery",
  Thriller = "Thriller",
  Romance = "Romance",
  Western = "Western",
  Dystopian = "Dystopian",
  Contemporary = "Contemporary",
  LiteraryFiction = "Literary Fiction",
  Horror = "Horror",
  HistoricalFiction = "Historical Fiction",
  Biography = "Biography",
  Autobiography = "Autobiography",
  SelfHelp = "Self-Help",
  TrueCrime = "True Crime",
  Poetry = "Poetry",
  GraphicNovel = "Graphic Novel",
  YoungAdult = "Young Adult",
  Childrens = "Children's",
  Travel = "Travel",
  Cookbook = "Cookbook",
  Art = "Art",
  History = "History",
  Science = "Science",
  Philosophy = "Philosophy",
  Religion = "Religion",
  Business = "Business",
  Education = "Education",
  Comics = "Comics",
  Manga = "Manga",
  Fiction = "Fiction", // Added Fiction genre
}

export class CreateBookDto {
  @IsString()
  title: string;

  @IsString()
  author: string;

  @IsInt()
  @Min(1000)
  @Max(new Date().getFullYear())
  year: number;

  @IsEnum(ValidGenres, {
    message: `Invalid genre, valid genres: ${Object.values(ValidGenres).join(", ")}`,
  })
  genre: ValidGenres;

  @IsBoolean()
  @IsOptional()
  isAvailable?: boolean;
}
