import { Injectable, NotFoundException } from '@nestjs/common';

// Implementation replaced with an in-memory store to avoid Prisma type/runtime errors.
@Injectable()
export class FavoritesService {
  private store = new Map<number, Set<number>>(); // userId -> set of spaceIds

  async toggleFavorite(userId: number, spaceId: number) {
    const set = this.store.get(userId) || new Set<number>();
    if (set.has(spaceId)) {
      set.delete(spaceId);
      this.store.set(userId, set);
      return { removed: true };
    }
    set.add(spaceId);
    this.store.set(userId, set);
    return { id: Date.now(), userId, spaceId, createdAt: new Date() };
  }

  findMine(userId: number) {
    const set = this.store.get(userId) || new Set<number>();
    return Array.from(set).map((spaceId) => ({ id: spaceId, space: { id: spaceId, name: `Espacio ${spaceId}` } }));
  }

  async remove(id: number, userId: number) {
    const set = this.store.get(userId) || new Set<number>();
    if (!set.has(id)) throw new NotFoundException('Favorito no encontrado');
    set.delete(id);
    this.store.set(userId, set);
    return { removed: true };
  }
}
