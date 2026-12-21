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
    const [status, setStatus] = useState("checking");

    useEffect(() => {
        if (!token) return;

        axiosConfig
            .get("/profile")
            .then(() => {
                setStatus("authorized");
            })
            .catch(() => {
                sessionStorage.removeItem("token");
                setStatus("unauthorized");
            });
    }, [token]);

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (status === "checking") {
        return null;
    }

    return status === "authorized" ? children : <Navigate to="/login" replace />;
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