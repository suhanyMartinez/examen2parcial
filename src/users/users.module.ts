import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { PrismaModule } from '../prisma/prisma.module';
import { FavoritesService } from './favorites.service';
import { FavoritesController } from './favorites.controller';
import { NotificationsService } from './notifications.service';
import { NotificationsController } from './notifications.controller';
import { SpacesModule } from '../spaces/spaces.module';

@Module({
  imports: [PrismaModule, SpacesModule],
  controllers: [UsersController, FavoritesController, NotificationsController],
  providers: [UsersService, FavoritesService, NotificationsService],
  exports: [UsersService, FavoritesService],
})
export class UsersModule {}
