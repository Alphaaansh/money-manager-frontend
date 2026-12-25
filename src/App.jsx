import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Home from "./pages/Home";
import Income from "./pages/Income";
import Expense from "./pages/Expense";
import Category from "./pages/Category";
import Filter from "./pages/Filter";
import Login from "./pages/Login";
import SignUp from "./pages/Signup";
import Landing from "./pages/Landing";
import axiosConfig from "./util/axiosConfig.jsx";
import {useEffect, useState} from "react";


const ProtectedRoute = ({ children }) => {
    const token = sessionStorage.getItem("token");
    const [status, setStatus] = useState(token ? "checking" : "unauthorized");

    useEffect(() => {
        if (!token) {
            return;
        }

        axiosConfig
            .get("/profile", { timeout: 5000 })
            .then(() => {
                setStatus("authorized");
            })
            .catch((err) => {
                console.error("Profile check failed:", err.response?.status, err.message);
                sessionStorage.removeItem("token");
                setStatus("unauthorized");
            });
    }, [token]);

    if (!token || status === "unauthorized") {
        return <Navigate to="/login" replace />;
    }

    if (status === "checking") {
        return (
            <div className="h-screen w-full flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="w-8 h-8 border-4 border-purple-700 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                    <p className="text-sm text-gray-600">Verifying session...</p>
                </div>
            </div>
        );
    }

    return children;
};

const App = () => {
    return (
        <>
            <Toaster position="top-right" />
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Root />} />
                    <Route path="/dashboard" element={<ProtectedRoute><Home /></ProtectedRoute>} />
                    <Route path="/income" element={<ProtectedRoute><Income /></ProtectedRoute>} />
                    <Route path="/expense" element={<ProtectedRoute><Expense /></ProtectedRoute>} />
                    <Route path="/category" element={<ProtectedRoute><Category /></ProtectedRoute>} />
                    <Route path="/filter" element={<ProtectedRoute><Filter /></ProtectedRoute>} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<SignUp />} />
                </Routes>
            </BrowserRouter>
        </>
    );
};

const Root = () => {
    const isAuthenticated = !!sessionStorage.getItem("token");
    return isAuthenticated ? <Navigate to="/dashboard" /> : <Landing />;
};

export default App;