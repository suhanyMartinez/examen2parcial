import { Link } from "react-router-dom";
import { Star, Wifi, Coffee, Projector, Heart } from "lucide-react";

const amenityIcons = {
    Wifi: Wifi,
    Café: Coffee,
    Proyector: Projector,
};

export default function SpaceCard({ space }) {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="relative">
                <img src={space.image} alt={space.name} className="w-full h-40 object-cover" />
                <button className="absolute top-3 right-3 bg-white/90 rounded-full p-2 hover:bg-white">
                    <Heart size={16} className="text-gray-500" />
                </button>
            </div>

            <div className="p-4">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-semibold text-gray-800">{space.name}</h3>
                        <p className="text-sm text-gray-500">{space.type}</p>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-700">
                        <Star size={14} className="fill-yellow-400 text-yellow-400" />
                        {space.rating}
                        <span className="text-gray-400">({space.reviewsCount})</span>
                    </div>
                </div>

                <div className="flex gap-2 mt-3">
                    {space.amenities.map((a) => {
                        const Icon = amenityIcons[a];
                        return (
                            <span
                                key={a}
                                className="flex items-center gap-1 text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                            >
                                {Icon && <Icon size={12} />}
                                {a}
                            </span>
                        );
                    })}
                </div>

                <div className="flex justify-between items-center mt-4">
                    <span className="font-bold text-indigo-600">
                        L. {space.pricePerHour}
                        <span className="text-gray-400 text-sm font-normal"> /hora</span>
                    </span>
                    <Link
                        to={`/spaces/${space.id}`}
                        className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-indigo-700"
                    >
                        Ver detalles
                    </Link>
                </div>
            </div>
        </div>
    );
}