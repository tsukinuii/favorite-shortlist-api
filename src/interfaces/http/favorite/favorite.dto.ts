import { IsNotEmpty, IsString } from "class-validator";

export class AddFavoriteDto {
  @IsString()
  @IsNotEmpty()
  userId: string;

  @IsString()
  @IsNotEmpty()
  propertyId: string;
}

export class RemoveFavoriteDto {
  @IsString()
  @IsNotEmpty()
  userId: string;

  @IsString()
  @IsNotEmpty()
  propertyId: string;
}

export class ListFavoriteDto {
  @IsString()
  @IsNotEmpty()
  userId: string;
}
