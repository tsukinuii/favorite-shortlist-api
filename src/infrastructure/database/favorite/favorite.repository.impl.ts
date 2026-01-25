import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { FavoriteOrmEntity } from './favorite.orm-entity';
import { Favorite } from '../../../domain/favorite/favorite.entity';
import { FavoriteRepository } from '../../../domain/favorite/favorite.repository';

@Injectable()
export class FavoriteRepositoryImpl implements FavoriteRepository {
  constructor(
    @InjectRepository(FavoriteOrmEntity)
    private readonly favoriteRepository: Repository<FavoriteOrmEntity>,
  ) {}

  async add(favorite: Favorite): Promise<void> {
    console.log('Saving favorite', favorite.userId, favorite.propertyId);
    await this.favoriteRepository.save(favorite);
  }

  async remove(userId: string, propertyId: string): Promise<void> {
    await this.favoriteRepository.delete({ userId, propertyId });
  }
 
  async findByUserId(userId: string): Promise<Favorite[]> {
    // throw new Error('DB connection failed');
    const ormEntities = await this.favoriteRepository.find({
      where: { userId },
    });
    return ormEntities.map(
      (entity) =>
        new Favorite(entity.userId, entity.propertyId, entity.createdAt),
    );
  }
}
