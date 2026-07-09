import { spaces } from "./spaces";

// Simulamos que el usuario marcó como favoritos los espacios con estos IDs
export const favoriteSpaceIds = [1];

export const favorites = spaces.filter((s) =>
    favoriteSpaceIds.includes(s.id)
);