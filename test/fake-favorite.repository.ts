import { Favorite } from "../src/domain/favorite/favorite.entity";
import { FavoriteRepository } from "../src/domain/favorite/favorite.repository";

export class FakeFavoriteRepository implements FavoriteRepository {
  private favorites: Favorite[] = [];
  
  async add(favorite: Favorite): Promise<void> {
    this.favorites.push(favorite);
  }
  
  async remove(userId: string, propertyId: string): Promise<void> {
    this.favorites = this.favorites.filter(f => f.userId !== userId || f.propertyId !== propertyId);
  }
  
  async findByUserId(userId: string): Promise<Favorite[]> {
    return this.favorites.filter(f => f.userId === userId);
  }
}
