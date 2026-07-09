import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, Wifi, Coffee, Projector, Heart, ArrowLeft, Calendar } from "lucide-react";
import { spaces } from "../mocks/spaces";
import { reviews } from "../mocks/reviews";

const amenityIcons = {
    Wifi: Wifi,
    Café: Coffee,
    Proyector: Projector,
};

export default function SpaceDetail() {
    const { id } = useParams();
    const space = spaces.find((s) => s.id === Number(id));
    const spaceReviews = reviews.filter((r) => r.spaceId === Number(id));

    const [selectedSlot, setSelectedSlot] = useState(null);
    const [booked, setBooked] = useState(false);
    const [isFavorite, setIsFavorite] = useState(false);

    if (!space) {
        return (
            <div className="text-center text-gray-400 mt-10">
                Espacio no encontrado.{" "}
                <Link to="/spaces" className="text-indigo-600">Volver</Link>
            </div>
        );
    }

    function handleReserve() {
        if (!selectedSlot) return;
        // Aquí luego irá: await apiFetch('/reservations', { method: 'POST', body: { spaceId: space.id, time: selectedSlot } })
        setBooked(true);
    }

    return (
        <div>
            <Link to="/spaces" className="flex items-center gap-1 text-gray-500 hover:text-indigo-600 text-sm mb-4">
                <ArrowLeft size={16} /> Volver a explorar
            </Link>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Columna izquierda: info del espacio */}
                <div>
                    <div className="relative rounded-2xl overflow-hidden">
                        <img src={space.image} alt={space.name} className="w-full h-64 object-cover" />
                        <button
                            onClick={() => setIsFavorite(!isFavorite)}
                            className="absolute top-3 right-3 bg-white/90 rounded-full p-2 hover:bg-white"
                        >
                            <Heart
                                size={18}
                                className={isFavorite ? "fill-red-500 text-red-500" : "text-gray-500"}
                            />
                        </button>
                    </div>

                    <div className="mt-5">
                        <h1 className="text-2xl font-bold text-gray-800">{space.name}</h1>
                        <p className="text-gray-500">{space.type}</p>

                        <div className="flex items-center gap-1 mt-2 text-sm text-gray-700">
                            <Star size={16} className="fill-yellow-400 text-yellow-400" />
                            <span className="font-medium">{space.rating}</span>
                            <span className="text-gray-400">({space.reviewsCount} reseñas)</span>
                        </div>

                        <div className="flex gap-2 mt-4 flex-wrap">
                            {space.amenities.map((a) => {
                                const Icon = amenityIcons[a];
                                return (
                                    <span
                                        key={a}
                                        className="flex items-center gap-1 text-sm bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full"
                                    >
                                        {Icon && <Icon size={14} />}
                                        {a}
                                    </span>
                                );
                            })}
                        </div>

                        <p className="text-2xl font-bold text-indigo-600 mt-5">
                            L. {space.pricePerHour}
                            <span className="text-gray-400 text-base font-normal"> /hora</span>
                        </p>
                    </div>

                    {/* Reseñas */}
                    <div className="mt-8">
                        <h2 className="font-semibold text-gray-800 mb-3">Reseñas</h2>
                        {spaceReviews.length === 0 ? (
                            <p className="text-gray-400 text-sm">Este espacio aún no tiene reseñas.</p>
                        ) : (
                            <div className="space-y-4">
                                {spaceReviews.map((r) => (
                                    <div key={r.id} className="border border-gray-100 rounded-xl p-4">
                                        <div className="flex justify-between items-center">
                                            <span className="font-medium text-gray-800 text-sm">{r.userName}</span>
                                            <div className="flex items-center gap-1 text-sm text-gray-600">
                                                <Star size={13} className="fill-yellow-400 text-yellow-400" />
                                                {r.rating}
                                            </div>
                                        </div>
                                        <p className="text-gray-500 text-sm mt-1">{r.comment}</p>
                                        <p className="text-gray-300 text-xs mt-1">{r.date}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Columna derecha: reservar */}
                <div className="bg-white border border-gray-100 rounded-2xl p-6 h-fit">
                    <h2 className="font-semibold text-gray-800 flex items-center gap-2 mb-4">
                        <Calendar size={18} /> Reservar espacio
                    </h2>

                    {booked ? (
                        <div className="bg-green-50 text-green-700 text-sm rounded-lg p-4 text-center">
                            ¡Reserva creada para las {selectedSlot}! Estado: pendiente de confirmación.
                        </div>
                    ) : (
                        <>
                            <p className="text-sm text-gray-500 mb-2">Horarios disponibles hoy</p>
                            <div className="grid grid-cols-3 gap-2 mb-5">
                                {space.availableSlots.map((slot) => (
                                    <button
                                        key={slot}
                                        onClick={() => setSelectedSlot(slot)}
                                        className={`py-2 rounded-lg text-sm border ${selectedSlot === slot
                                                ? "bg-indigo-600 text-white border-indigo-600"
                                                : "bg-white text-gray-600 border-gray-200 hover:border-indigo-300"
                                            }`}
                                    >
                                        {slot}
                                    </button>
                                ))}
                            </div>

                            <button
                                onClick={handleReserve}
                                disabled={!selectedSlot}
                                className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-200 disabled:cursor-not-allowed transition-colors"
                            >
                                {selectedSlot ? `Reservar a las ${selectedSlot}` : "Selecciona un horario"}
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
