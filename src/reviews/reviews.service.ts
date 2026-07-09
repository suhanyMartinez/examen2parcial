import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateReviewDto) {
    // Verifica que el usuario tenga al menos una reserva COMPLETED en ese espacio
    const completedReservation = await this.prisma.reservation.findFirst({
      where: {
        userId,
        spaceId: dto.spaceId,
        status: 'COMPLETED',
      },
    });

    if (!completedReservation) {
      throw new BadRequestException(
        'Solo puedes reseñar espacios donde tengas una reserva completada',
      );
    }

    const existing = await this.prisma.review.findFirst({ where: { userId, spaceId: dto.spaceId } });

    if (existing) {
      throw new ConflictException('Ya dejaste una reseña para este espacio');
    }

    return this.prisma.review.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        rating: dto.rating,
        comment: dto.comment,
      },
    });
  }

  async findBySpace(spaceId: number) {
    const reviews = await this.prisma.review.findMany({
      where: { spaceId },
      include: { user: { select: { id: true, name: true } } },
      orderBy: { createdAt: 'desc' },
    });

    const avgRating =
      reviews.length > 0
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        : 0;

    return { reviews, avgRating, count: reviews.length };
  }

  // Devuelve los spaceIds que el usuario ya reseñó (para pintar "hasReview" en el frontend)
  async findMySpaceIds(userId: number) {
    const reviews = await this.prisma.review.findMany({
      where: { userId },
      select: { spaceId: true },
    });
    return reviews.map((r) => r.spaceId);
  }
}