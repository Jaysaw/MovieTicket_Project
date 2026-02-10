import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Dashboard from "./pages/Dashboard/Dashboard";
import CinemaList from "./pages/Cinemas/CinemaList";
import ShowTimings from "./pages/ShowTimings/ShowTimings";
import Success from "./pages/Success/Success";
import ProtectedRoute from "./components/ProtectedRoute";

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/cinemas/:movieId"
                element={
                    <ProtectedRoute>
                        <CinemaList />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/show/:movieId/:cinemaName"
                element={
                    <ProtectedRoute>
                        <ShowTimings />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/success"
                element={
                    <ProtectedRoute>
                        <Success />
                    </ProtectedRoute>
                }
            />
        </Routes>
    );
};

export default AppRoutes;
