/**
 * AuthContext.jsx
 * ───────────────
 * Global authentication state for the LMS.
 *
 * What it stores (in memory + localStorage):
 *   user  – { name, mobile, loginTime }
 *   isAuthenticated – derived boolean
 *   isLoading – true only during the initial localStorage read on mount
 *
 * Exposed methods:
 *   login(userData)  – persist user, mark authenticated
 *   logout()         – clear user, remove from localStorage
 *
 * OTP generation / verification lives in AuthPage (component state)
 * so it NEVER touches localStorage – mock codes stay in memory only.
 *
 * ─── How to swap mock OTP for a real backend ───────────────────────
 *  1. Move sendOtp()  into this context, hit your API there.
 *  2. Move verifyOtp() into this context, hit your API there.
 *  3. Delete the MOCK_OTP logic in OtpVerification.jsx.
 * ────────────────────────────────────────────────────────────────────
 */

import React, { createContext, useContext, useState, useEffect } from "react";

/* ── Storage key ── */
const STORAGE_KEY = "lms-auth-user";

/* ── Default context shape ── */
const AuthContext = createContext({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    login: () => { },
    logout: () => { },
});

/* ─────────────────────────────────────────
   Provider
───────────────────────────────────────── */
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    /* ── Restore session from localStorage on mount ── */
    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                /* Basic sanity check – must have mobile + the flag */
                if (parsed?.mobile && parsed?.isAuthenticated) {
                    setUser(parsed);
                }
            }
        } catch {
            /* Corrupted JSON – just wipe it */
            localStorage.removeItem(STORAGE_KEY);
        } finally {
            setIsLoading(false);
        }
    }, []);

    /* ── Mark user as authenticated ── */
    const login = (userData) => {
        const payload = {
            ...userData,
            isAuthenticated: true,
            loginTime: new Date().toISOString(),
        };
        setUser(payload);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    };

    /* ── Clear session ── */
    const logout = () => {
        setUser(null);
        localStorage.removeItem(STORAGE_KEY);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user?.isAuthenticated,
                isLoading,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

/* ── Consumer hook ── */
export const useAuth = () => useContext(AuthContext);
