import { Controller, Post, Req, Body, UseGuards, Get, Delete, Param, ParseIntPipe } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { FavoritesService } from './favorites.service';

@UseGuards(JwtAuthGuard)
@Controller('favorites')
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Post()
  toggle(@Req() req: any, @Body() body: { spaceId: number }) {
    return this.favoritesService.toggleFavorite(req.user.userId, body.spaceId);
  }

  @Get('me')
  me(@Req() req: any) {
    return this.favoritesService.findMine(req.user.userId);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.favoritesService.remove(id, req.user.userId);
  }
}
