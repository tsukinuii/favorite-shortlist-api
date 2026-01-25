import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { FavoriteOrmEntity } from './infrastructure/database/favorite/favorite.orm-entity';
import { FavoriteModule } from './modules/favorite.module';

@Module({
  imports: [
    TypeOrmModule.forRoot(
      {
        type: 'sqlite',
        database: 'database.sqlite',
        entities: [FavoriteOrmEntity],
        synchronize: true,
        busyTimeout: 3000,
      }
    ),
    FavoriteModule,
  ],
})
export class AppModule {}
