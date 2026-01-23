import { Controller, Post, Body, Delete, Get, Param } from '@nestjs/common';
import { FavoriteService } from 'src/application/favorite/favorite.service';
import { AddFavoriteDto, RemoveFavoriteDto, ListFavoriteDto } from './favorite.dto';

@Controller('favorites')
export class FavoriteController {
  constructor(private readonly favoriteService: FavoriteService) {}

  @Post()
  async addFavorite(
    @Body() dto: AddFavoriteDto,
  ) {
    return this.favoriteService.add(dto.userId, dto.propertyId);
  }

  @Delete()
  async removeFavorite(
    @Body() dto: RemoveFavoriteDto,
  ) {
    return this.favoriteService.remove(dto.userId, dto.propertyId);
  }

  @Get()
  async getFavorites(@Body() dto: ListFavoriteDto) {
    return this.favoriteService.list(dto.userId);
  }
}
