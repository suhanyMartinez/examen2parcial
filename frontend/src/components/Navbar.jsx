import { Link, useNavigate } from "react-router-dom";
import { Bell, Heart, User, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { notifications } from "../mocks/notifications";

export default function Navbar() {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const unread = notifications.filter(n => !n.read).length;

    function handleLogout() {
        logout();
        navigate('/');
    }

    return (
        <nav className="flex items-center justify-between px-6 py-4 border-b bg-white">
            <Link to="/spaces" className="text-xl font-bold text-indigo-600">Nido</Link>
            <div className="flex items-center gap-6">
                <Link to="/reservas" className="text-gray-600 hover:text-indigo-600">Mis reservas</Link>
                <Link to="/favoritos" className="relative text-gray-600 hover:text-indigo-600">
                    <Heart size={20} />
                </Link>
                <button className="relative text-gray-600 hover:text-indigo-600">
                    <Bell size={20} />
                    {unread > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                            {unread}
                        </span>
                    )}
                </button>
                <User size={20} className="text-gray-600" />
                <button onClick={handleLogout} className="text-gray-400 hover:text-red-500">
                    <LogOut size={20} />
                </button>
            </div>
        </nav>
    );
}