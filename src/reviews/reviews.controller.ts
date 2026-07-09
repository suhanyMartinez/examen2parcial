import { Body, Controller, Get, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';

@Controller()
export class ReviewsController {
  constructor(private reviewsService: ReviewsService) {}

  @UseGuards(JwtAuthGuard)
  @Post('reviews')
  create(@Req() req, @Body() dto: CreateReviewDto) {
    return this.reviewsService.create(req.user.id, dto);
  }

  @Get('spaces/:id/reviews')
  findBySpace(@Param('id', ParseIntPipe) id: number) {
    return this.reviewsService.findBySpace(id);
  }

  @UseGuards(JwtAuthGuard)
  @Get('reviews/mine')
  findMine(@Req() req) {
    return this.reviewsService.findMySpaceIds(req.user.id);
  }
}