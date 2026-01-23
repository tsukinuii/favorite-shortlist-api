import { Favorite } from './favorite.entity';

export interface FavoriteRepository {
  add(favorite: Favorite): Promise<void>;
  remove(userId: string, propertyId: string): Promise<void>;
  findByUserId(userId: string): Promise<Favorite[]>;
}
