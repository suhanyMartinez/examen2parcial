import { Calendar, Clock, Star } from "lucide-react";

const statusStyles = {
    pendiente: "bg-yellow-50 text-yellow-700 border-yellow-200",
    confirmada: "bg-green-50 text-green-700 border-green-200",
    finalizada: "bg-gray-100 text-gray-600 border-gray-200",
    cancelada: "bg-red-50 text-red-600 border-red-200",
};

const statusLabels = {
    pendiente: "Pendiente",
    confirmada: "Confirmada",
    finalizada: "Finalizada",
    cancelada: "Cancelada",
};

export default function ReservationCard({ reservation, onCancel, onReview }) {
    const { spaceName, spaceImage, date, time, status, hasReview } = reservation;

    return (
        <div className="bg-white border border-gray-100 rounded-2xl p-4 flex gap-4 items-center">
            <img
                src={spaceImage}
                alt={spaceName}
                className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
            />

            <div className="flex-1">
                <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-gray-800">{spaceName}</h3>
                    <span
                        className={`text-xs font-medium px-2 py-1 rounded-full border ${statusStyles[status]}`}
                    >
                        {statusLabels[status]}
                    </span>
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
                    <span className="flex items-center gap-1">
                        <Calendar size={14} /> {date}
                    </span>
                    <span className="flex items-center gap-1">
                        <Clock size={14} /> {time}
                    </span>
                </div>

                <div className="flex gap-3 mt-3">
                    {status === "pendiente" || status === "confirmada" ? (
                        <button
                            onClick={() => onCancel(reservation.id)}
                            className="text-sm text-red-600 hover:underline"
                        >
                            Cancelar
                        </button>
                    ) : null}

                    {status === "finalizada" && !hasReview && (
                        <button
                            onClick={() => onReview(reservation.id)}
                            className="flex items-center gap-1 text-sm text-indigo-600 hover:underline"
                        >
                            <Star size={14} /> Dejar reseña
                        </button>
                    )}

                    {status === "finalizada" && hasReview && (
                        <span className="text-sm text-gray-400">Ya calificaste este espacio</span>
                    )}
                </div>
            </div>
        </div>
    );
}