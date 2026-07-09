import { useState } from "react";
import { reservations as mockReservations } from "../mocks/reservations";
import ReservationCard from "../components/ReservationCard";

const tabs = ["Todas", "pendiente", "confirmada", "finalizada", "cancelada"];
const tabLabels = {
    Todas: "Todas",
    pendiente: "Pendientes",
    confirmada: "Confirmadas",
    finalizada: "Finalizadas",
    cancelada: "Canceladas",
};

export default function MisReservas() {
    const [reservations, setReservations] = useState(mockReservations);
    const [activeTab, setActiveTab] = useState("Todas");

    const filtered =
        activeTab === "Todas"
            ? reservations
            : reservations.filter((r) => r.status === activeTab);

    function handleCancel(id) {
        // Luego: await apiFetch(`/reservations/${id}/cancel`, { method: 'PATCH' })
        setReservations((prev) =>
            prev.map((r) => (r.id === id ? { ...r, status: "cancelada" } : r))
        );
    }

    function handleReview(id) {
        // Luego: abrir un modal para POST /reviews
        alert(`Aquí abriremos el formulario de reseña para la reserva #${id}`);
    }

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-1">Mis reservas</h1>
            <p className="text-gray-500 mb-6">Historial y estado de tus reservas</p>

            <div className="flex gap-2 mb-6 flex-wrap">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-1.5 rounded-full text-sm border ${activeTab === tab
                                ? "bg-indigo-600 text-white border-indigo-600"
                                : "bg-white text-gray-600 border-gray-200"
                            }`}
                    >
                        {tabLabels[tab]}
                    </button>
                ))}
            </div>

            {filtered.length === 0 ? (
                <p className="text-gray-400 text-center mt-10">No tienes reservas en este estado.</p>
            ) : (
                <div className="flex flex-col gap-4">
                    {filtered.map((r) => (
                        <ReservationCard
                            key={r.id}
                            reservation={r}
                            onCancel={handleCancel}
                            onReview={handleReview}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}