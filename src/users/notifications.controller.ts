import { Controller, Post, Body, UseGuards, Req, Get, Patch, Param, ParseIntPipe } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { NotificationsService } from './notifications.service';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@UseGuards(JwtAuthGuard)
@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  // Admin can create notifications for users
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @Post()
  create(@Body() body: { userId: number; message: string }) {
    return this.notificationsService.create(body.userId, body.message);
  }

  @Get('me')
  me(@Req() req: any) {
    return this.notificationsService.findMine(req.user.userId);
  }

  @Patch(':id/read')
  markRead(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.notificationsService.markRead(id, req.user.userId);
  }
}
