import { useState } from "react";
import { spaces } from "../mocks/spaces";
import { favoriteSpaceIds } from "../mocks/favorites";
import SpaceCard from "../components/SpaceCard";

export default function Favoritos() {
    const [favoriteIds, setFavoriteIds] = useState(favoriteSpaceIds);

    const favoriteSpaces = spaces.filter((s) => favoriteIds.includes(s.id));

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-1">Mis favoritos</h1>
            <p className="text-gray-500 mb-6">
                {favoriteSpaces.length} espacio{favoriteSpaces.length !== 1 && "s"} guardado
                {favoriteSpaces.length !== 1 && "s"}
            </p>

            {favoriteSpaces.length === 0 ? (
                <p className="text-gray-400 text-center mt-10">
                    Aún no tienes espacios favoritos. Explora y guarda los que más te gusten.
                </p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {favoriteSpaces.map((space) => (
                        <SpaceCard key={space.id} space={space} />
                    ))}
                </div>
            )}
        </div>
    );
}
