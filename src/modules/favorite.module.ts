import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { FavoriteOrmEntity } from '../infrastructure/database/favorite/favorite.orm-entity';
import { FavoriteRepositoryImpl } from '../infrastructure/database/favorite/favorite.repository.impl';
import { FavoriteService } from 'src/application/favorite/favorite.service';
import { FavoriteController } from '../interfaces/http/favorite/favorite.controller';

@Module({
  imports: [TypeOrmModule.forFeature([FavoriteOrmEntity])],
  controllers: [FavoriteController],
  providers: [
    FavoriteService,
    { 
      provide: 'FavoriteRepository', 
      useClass: FavoriteRepositoryImpl 
    },
  ],
  exports: [FavoriteService],
})
export class FavoriteModule {}
