import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';

// In-memory reviews implementation to avoid Prisma dependency during design phase
@Injectable()
export class ReviewsService {
  private reviews: any[] = [];

  async create(userId: number, data: { spaceId: number; rating: number; comment?: string }) {
    if (data.rating < 1 || data.rating > 5) throw new BadRequestException('rating debe estar entre 1 y 5');
    const review = { id: Date.now(), userId, spaceId: data.spaceId, rating: data.rating, comment: data.comment, createdAt: new Date(), updatedAt: new Date() };
    this.reviews.unshift(review);
    return review;
  }

  findBySpace(spaceId: number) {
    return this.reviews.filter((r) => r.spaceId === spaceId).map((r) => ({ ...r, user: { id: r.userId, name: `Usuario ${r.userId}` } }));
  }

  findMine(userId: number) {
    return this.reviews.filter((r) => r.userId === userId).map((r) => ({ ...r, space: { id: r.spaceId, name: `Espacio ${r.spaceId}` } }));
  }

  async update(id: number, userId: number, role: string, data: { rating?: number; comment?: string }) {
    const idx = this.reviews.findIndex((r) => r.id === id);
    if (idx === -1) throw new NotFoundException('Reseña no encontrada');
    const review = this.reviews[idx];
    if (review.userId !== userId && role !== 'ADMIN') throw new ForbiddenException('No puedes editar esta reseña');
    if (data.rating && (data.rating < 1 || data.rating > 5)) throw new BadRequestException('rating debe estar entre 1 y 5');
    this.reviews[idx] = { ...review, ...data, updatedAt: new Date() };
    return this.reviews[idx];
  }

  async remove(id: number, userId: number, role: string) {
    const idx = this.reviews.findIndex((r) => r.id === id);
    if (idx === -1) throw new NotFoundException('Reseña no encontrada');
    const review = this.reviews[idx];
    if (review.userId !== userId && role !== 'ADMIN') throw new ForbiddenException('No puedes eliminar esta reseña');
    this.reviews.splice(idx, 1);
    return { removed: true };
  }
}
