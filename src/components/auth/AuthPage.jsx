/**
 * AuthPage.jsx
 * ─────────────
 * Container that manages the two-step auth flow:
 *   Step 1 → SignIn    (collect mobile, send OTP)
 *   Step 2 → OtpVerification (enter code, verify)
 *
 * On success, calls auth.login() which sets isAuthenticated = true
 * and ProtectedRoute then renders the main LMS app.
 *
 * The ThemeToggle is pinned to the top-right corner
 * so users can switch theme even on the login screen.
 */

import React, { useState } from "react";
import SignIn from "./SignIn";
import OtpVerification from "./OtpVerification";
import ThemeToggle from "../ThemeToggle";
import { useAuth } from "../../context/AuthContext";

const AuthPage = () => {
    const { login } = useAuth();

    /* ── Multi-step state ── */
    const [step, setStep] = useState("signin");   // "signin" | "otp"
    const [mobile, setMobile] = useState("");
    const [otp, setOtp] = useState("");          // current mock OTP (dev only)

    /* Called by SignIn when Send OTP succeeds */
    const handleOtpSent = (mobileNumber, generatedOtp) => {
        setMobile(mobileNumber);
        setOtp(generatedOtp);
        setStep("otp");
    };

    /* Called by OtpVerification on Resend */
    const handleResend = (newOtp) => {
        setOtp(newOtp);
    };

    /* Called by OtpVerification on success */
    const handleVerified = () => {
        /*
         * Build a minimal user profile from the mobile number.
         * In production you'd use the token / profile returned by the API.
         */
        login({
            name: "Anand Kumar",   // TODO: fetch from backend / onboarding
            mobile: mobile,
            avatar: "AK",
        });
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#0f1117] flex items-center justify-center p-4 relative">

            {/* Background decorative glows (dark mode only) */}
            <div aria-hidden className="pointer-events-none fixed -top-40 -left-40 w-96 h-96 rounded-full bg-indigo-600/8 dark:bg-indigo-600/8 blur-3xl" />
            <div aria-hidden className="pointer-events-none fixed -bottom-40 -right-40 w-96 h-96 rounded-full bg-violet-600/8 dark:bg-violet-600/8 blur-3xl" />

            {/* ── Theme toggle in top-right corner ── */}
            <div className="fixed top-4 right-4 z-50">
                <ThemeToggle />
            </div>

            {/* ── Card ── */}
            <div className="relative w-full max-w-md bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] rounded-3xl shadow-2xl shadow-black/5 dark:shadow-black/50 p-8 sm:p-10 animate-fade-in-up">

                {/* Step indicator */}
                <div className="flex items-center gap-2 mb-8">
                    {["signin", "otp"].map((s, i) => (
                        <React.Fragment key={s}>
                            <div
                                className={`
                  flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-bold
                  transition-all duration-300
                  ${step === s || (i === 0 && step === "otp")
                                        ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                                        : "bg-slate-100 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] text-slate-400 dark:text-slate-500"
                                    }
                `}
                            >
                                {i === 0 && step === "otp" ? "✓" : i + 1}
                            </div>
                            {i === 0 && (
                                <div className={`flex-1 h-px transition-all duration-500 ${step === "otp" ? "bg-indigo-500" : "bg-slate-200 dark:bg-[#2a2d3e]"}`} />
                            )}
                        </React.Fragment>
                    ))}
                </div>

                {/* ── Animated step panels ── */}
                <div
                    key={step}
                    className="animate-fade-in-up"
                    style={{ animationDuration: "0.25s" }}
                >
                    {step === "signin" ? (
                        <SignIn onOtpSent={handleOtpSent} />
                    ) : (
                        <OtpVerification
                            mobile={mobile}
                            generatedOtp={otp}
                            onVerified={handleVerified}
                            onBack={() => setStep("signin")}
                            onResend={handleResend}
                        />
                    )}
                </div>
            </div>

            {/* Bottom brand tag */}
            <p className="fixed bottom-4 left-1/2 -translate-x-1/2 text-[11px] text-slate-400 dark:text-slate-600">
                © 2026 EduVerse Learning Platform
            </p>
        </div>
    );
};

export default AuthPage;
