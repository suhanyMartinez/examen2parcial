import { Module } from '@nestjs/common';
import { SpacesController } from './spaces.controller';
import { SpacesService } from './spaces.service';
import { PrismaModule } from '../prisma/prisma.module';
import { ReviewsService } from './reviews.service';
import { ReviewsController } from './reviews.controller';

@Module({
  imports: [PrismaModule],
  controllers: [SpacesController, ReviewsController],
  providers: [SpacesService, ReviewsService],
  exports: [SpacesService, ReviewsService],
})
export class SpacesModule {}
