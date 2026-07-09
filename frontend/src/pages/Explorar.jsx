import { useState } from "react";
import { Search } from "lucide-react";
import { spaces } from "../mocks/spaces";
import SpaceCard from "../components/SpaceCard";

const filters = ["Todos", "Sala privada", "Escritorio compartido"];

export default function Explorar() {
    const [query, setQuery] = useState("");
    const [filter, setFilter] = useState("Todos");

    const filtered = spaces.filter((s) => {
        const matchesQuery = s.name.toLowerCase().includes(query.toLowerCase());
        const matchesFilter = filter === "Todos" || s.type === filter;
        return matchesQuery && matchesFilter;
    });

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-1">Explorar espacios</h1>
            <p className="text-gray-500 mb-6">Encuentra el espacio perfecto para trabajar</p>

            <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center flex-1 bg-white border border-gray-200 rounded-lg px-3 py-2">
                    <Search size={18} className="text-gray-400 mr-2" />
                    <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Buscar espacios..."
                        className="w-full outline-none text-sm"
                    />
                </div>
            </div>

            <div className="flex gap-2 mb-6">
                {filters.map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-1.5 rounded-full text-sm border ${filter === f
                                ? "bg-indigo-600 text-white border-indigo-600"
                                : "bg-white text-gray-600 border-gray-200"
                            }`}
                    >
                        {f}
                    </button>
                ))}
            </div>

            {filtered.length === 0 ? (
                <p className="text-gray-400 text-center mt-10">No se encontraron espacios.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filtered.map((space) => (
                        <SpaceCard key={space.id} space={space} />
                    ))}
                </div>
            )}
        </div>
    );
}