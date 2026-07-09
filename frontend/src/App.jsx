import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Explorar from "./pages/Explorar";
import SpaceDetail from "./pages/SpaceDetail";

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/spaces"
          element={
            <ProtectedRoute>
              <Layout><Explorar /></Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/spaces/:id"
          element={
            <ProtectedRoute>
              <Layout><SpaceDetail /></Layout>
            </ProtectedRoute>
          }
        />

        {/* Pendientes: descomentar cuando creemos estas páginas
        <Route
          path="/reservas"
          element={
            <ProtectedRoute>
              <Layout><MisReservas /></Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/favoritos"
          element={
            <ProtectedRoute>
              <Layout><Favoritos /></Layout>
            </ProtectedRoute>
          }
        />
        */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;