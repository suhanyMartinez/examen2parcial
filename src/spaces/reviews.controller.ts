import { Controller, Post, Body, UseGuards, Req, Get, Param, ParseIntPipe, Patch, Delete } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ReviewsService } from './reviews.service';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@UseGuards(JwtAuthGuard)
@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post()
  create(@Req() req: any, @Body() body: { spaceId: number; rating: number; comment?: string }) {
    return this.reviewsService.create(req.user.userId, body);
  }

  @Get('space/:spaceId')
  bySpace(@Param('spaceId', ParseIntPipe) spaceId: number) {
    return this.reviewsService.findBySpace(spaceId);
  }

  @Get('me')
  me(@Req() req: any) {
    return this.reviewsService.findMine(req.user.userId);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Req() req: any, @Body() body: { rating?: number; comment?: string }) {
    return this.reviewsService.update(id, req.user.userId, req.user.role, body);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.reviewsService.remove(id, req.user.userId, req.user.role);
  }
}
