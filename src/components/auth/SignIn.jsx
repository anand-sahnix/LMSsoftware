/**
 * SignIn.jsx
 * ──────────
 * Step 1 of the auth flow – collect mobile number and trigger OTP.
 *
 * Props:
 *   onOtpSent(mobile, otp)  – called when OTP is generated; parent switches to OTP step
 */

import React, { useState } from "react";
import { Phone, ArrowRight, Zap } from "lucide-react";
import ThemeToggle from "../ThemeToggle";

/* ────────────────────────────────────────────────
   Validation helpers
──────────────────────────────────────────────── */

/** Strip everything except digits */
const digitsOnly = (str) => str.replace(/\D/g, "");

/**
 * Basic Indian mobile number rules:
 *  – Exactly 10 digits
 *  – Must not start with 0 or 1
 * Change to your locale / requirements as needed.
 */
const validateMobile = (num) => {
    if (num.length !== 10) return "Mobile number must be exactly 10 digits.";
    if (/^[01]/.test(num)) return "Mobile number cannot start with 0 or 1.";
    return null; // valid
};

/* ────────────────────────────────────────────────
   Mock OTP generator
   ─────────────────────────────────────────────
   TODO: Replace this function body with a real API call:
     const res = await fetch('/api/auth/send-otp', {
       method: 'POST',
       body: JSON.stringify({ mobile }),
     });
     return (await res.json()).sessionId; // backend tracks the OTP
──────────────────────────────────────────────── */
export const generateMockOtp = () =>
    Math.floor(100000 + Math.random() * 900000).toString();

/* ────────────────────────────────────────────────
   Component
──────────────────────────────────────────────── */
const SignIn = ({ onOtpSent }) => {
    const [mobile, setMobile] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    /* Only allow digits and cap at 10 */
    const handleMobileChange = (e) => {
        const digits = digitsOnly(e.target.value).slice(0, 10);
        setMobile(digits);
        if (error) setError(""); // clear error on edit
    };

    /* ── Send OTP ── */
    const handleSendOtp = async (e) => {
        e.preventDefault();
        const validationError = validateMobile(mobile);
        if (validationError) { setError(validationError); return; }

        setIsLoading(true);
        try {
            /*
             * ─── MOCK: simulate network delay ─────────────────────────────
             * In production, fire your real SMS API here and return
             * a session token; don't send the OTP to the client.
             * ──────────────────────────────────────────────────────────────
             */
            await new Promise((r) => setTimeout(r, 1000));
            const otp = generateMockOtp();
            onOtpSent(mobile, otp);
        } catch {
            setError("Failed to send OTP. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const isValid = mobile.length === 10 && !validateMobile(mobile);

    return (
        <div className="w-full">
            {/* ── Branding ── */}
            <div className="flex flex-col items-center mb-8">
                <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-xl shadow-indigo-600/30 mb-4">
                    <Zap size={26} className="text-white" />
                </div>
                <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">EduVerse</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Sign in to continue learning</p>
            </div>

            {/* ── Form ── */}
            <form onSubmit={handleSendOtp} className="space-y-5">
                {/* Label */}
                <div>
                    <label
                        htmlFor="mobile-input"
                        className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2 uppercase tracking-wider"
                    >
                        Mobile Number
                    </label>

                    {/* Input row: country pill + number field */}
                    <div
                        className={`flex items-center rounded-xl border bg-slate-50 dark:bg-[#1e2033] overflow-hidden transition-all duration-200 ${error
                                ? "border-rose-400 dark:border-rose-500/70"
                                : "border-slate-200 dark:border-[#2a2d3e] focus-within:border-indigo-400 dark:focus-within:border-indigo-500/60 focus-within:shadow-[0_0_0_3px_rgba(99,102,241,0.12)]"
                            }`}
                    >
                        {/* Country code pill */}
                        <div className="flex items-center gap-1.5 px-3 py-3.5 border-r border-slate-200 dark:border-[#2a2d3e] shrink-0 bg-white dark:bg-[#13151f]">
                            <span className="text-base leading-none">🇮🇳</span>
                            <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">+91</span>
                        </div>

                        {/* Number field */}
                        <div className="relative flex-1 flex items-center">
                            <Phone size={14} className="absolute left-3 text-slate-400 dark:text-slate-500 pointer-events-none" />
                            <input
                                id="mobile-input"
                                type="tel"
                                inputMode="numeric"
                                value={mobile}
                                onChange={handleMobileChange}
                                placeholder="Enter 10-digit number"
                                autoFocus
                                autoComplete="tel-national"
                                className="w-full pl-9 pr-4 py-3.5 bg-transparent text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 outline-none"
                            />
                        </div>
                    </div>

                    {/* Error message */}
                    {error && (
                        <p className="text-xs text-rose-500 dark:text-rose-400 mt-1.5 flex items-center gap-1">
                            <span>⚠</span> {error}
                        </p>
                    )}
                </div>

                {/* Character counter */}
                <div className="flex justify-end -mt-3">
                    <span className={`text-[11px] ${mobile.length === 10 ? "text-emerald-500 dark:text-emerald-400" : "text-slate-400 dark:text-slate-500"}`}>
                        {mobile.length}/10
                    </span>
                </div>

                {/* Send OTP button */}
                <button
                    id="send-otp-btn"
                    type="submit"
                    disabled={!isValid || isLoading}
                    className={`
            w-full flex items-center justify-center gap-2 py-3.5 rounded-xl
            text-sm font-semibold transition-all duration-200 cursor-pointer
            ${isValid && !isLoading
                            ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/25 hover:shadow-indigo-500/30 active:scale-[.98]"
                            : "bg-slate-100 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] text-slate-400 dark:text-slate-500 cursor-not-allowed"
                        }
          `}
                >
                    {isLoading ? (
                        <>
                            <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                            Sending OTP…
                        </>
                    ) : (
                        <>
                            Get OTP
                            <ArrowRight size={15} />
                        </>
                    )}
                </button>
            </form>

            {/* ── Footer note ── */}
            <p className="text-center text-[11px] text-slate-400 dark:text-slate-500 mt-6 leading-relaxed">
                By continuing you agree to EduVerse&apos;s{" "}
                <span className="text-indigo-500 dark:text-indigo-400 cursor-pointer hover:underline">Terms of Service</span>
                {" "}&amp;{" "}
                <span className="text-indigo-500 dark:text-indigo-400 cursor-pointer hover:underline">Privacy Policy</span>.
            </p>
        </div>
    );
};

export default SignIn;
