import { Injectable, Inject } from '@nestjs/common';

import { Favorite } from '../../domain/favorite/favorite.entity';
import { FavoriteRepository } from '../../domain/favorite/favorite.repository';

@Injectable()
export class FavoriteService {
  constructor(
    @Inject('FavoriteRepository')
    private readonly favoriteRepository: FavoriteRepository,
  ) {}

  async add(userId: string, propertyId: string) {
    try {
    const favorite = await this.favoriteRepository.findByUserId(userId);

    const alreadyFavorite = favorite.some((f) => f.propertyId === propertyId);
    if (alreadyFavorite) {
      return { success: false };
    }
    const newFavorite = new Favorite(userId, propertyId, new Date());
    await this.favoriteRepository.add(newFavorite);
    return { success: true };
    } catch (error) {
      throw error;
    }
  }

  async remove(userId: string, propertyId: string) {
    try {
      const favorite = await this.favoriteRepository.findByUserId(userId);
      const favoriteToRemove = favorite.some(
        (f) => f.propertyId === propertyId,
      );

      if (!favoriteToRemove) {
        return { success: false };
      }
      await this.favoriteRepository.remove(userId, propertyId);
      return { success: true };
    } catch (error) {
      // unexpected infrastructure failure
      throw error;
    }
  }

  async list(userId: string) {
    try {
      return await this.favoriteRepository.findByUserId(userId);
    } catch (error) {
      throw error;
    }
  }
}
