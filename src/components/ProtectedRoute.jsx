/**
 * ProtectedRoute.jsx
 * ───────────────────
 * Gate component that guards access to the main LMS app.
 *
 * Render tree decisions:
 *   isLoading        → <LoadingScreen />   (while localStorage is being read)
 *   !isAuthenticated → <AuthPage />        (sign-in / OTP flow)
 *   isAuthenticated  → children            (the real app)
 */

import React from "react";
import { Zap } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import AuthPage from "./auth/AuthPage";

/* ── Branded splash screen shown only during the ≈ 1 frame localStorage read ── */
const LoadingScreen = () => (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0f1117] flex flex-col items-center justify-center gap-5">
        <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-2xl shadow-indigo-600/30 animate-pulse">
                <Zap size={30} className="text-white" />
            </div>
            {/* Spinning ring */}
            <div className="absolute inset-0 rounded-2xl border-2 border-indigo-400/40 animate-spin" style={{ animationDuration: "2s" }} />
        </div>
        <div className="text-center">
            <p className="text-base font-bold text-slate-800 dark:text-white tracking-tight">EduVerse</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Loading your session…</p>
        </div>
    </div>
);

/* ── Gate ── */
const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, isLoading } = useAuth();

    if (isLoading) return <LoadingScreen />;
    if (!isAuthenticated) return <AuthPage />;

    return children;
};

export default ProtectedRoute;
