/**
 * OtpVerification.jsx
 * ────────────────────
 * Step 2 of the auth flow – verify the 6-digit OTP.
 *
 * Features:
 *  - 6 individual digit-boxes with auto-advance / auto-backspace
 *  - 60-second countdown; resend resets the timer
 *  - Max 3 resend attempts; 3 wrong-entry lockout (30 s cool-down)
 *  - Dev-mode hint banner (remove in production)
 *
 * Props:
 *   mobile        – string: "+91 XXXXXXXXXX" label
 *   generatedOtp  – string: the current mock OTP (dev only)
 *   onVerified()  – called when OTP matches; parent calls auth.login()
 *   onBack()      – return to SignIn
 *   onResend(newOtp) – generate + pass a fresh OTP
 *
 * ─── Production swap ────────────────────────────────────────────────
 *   1. Remove `generatedOtp` prop and the Dev-mode banner.
 *   2. In handleVerify(), call your API: POST /api/auth/verify-otp
 *   3. The server returns a token; call onVerified(token).
 * ────────────────────────────────────────────────────────────────────
 */

import React, { useState, useEffect, useRef, useCallback } from "react";
import { ArrowLeft, RefreshCw, ShieldCheck, Smartphone } from "lucide-react";
import { generateMockOtp } from "./SignIn";

/* ── Constants ── */
const OTP_LENGTH = 6;
const OTP_TTL = 60;  // seconds until OTP expires
const MAX_RESENDS = 3;   // how many resends before lockout
const MAX_ATTEMPTS = 3;   // wrong-entry lockout trigger

const OtpVerification = ({ mobile, generatedOtp, onVerified, onBack, onResend }) => {
    /* ── OTP input state ── */
    const [digits, setDigits] = useState(Array(OTP_LENGTH).fill(""));
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    /* ── Countdown ── */
    const [timeLeft, setTimeLeft] = useState(OTP_TTL);
    const [canResend, setCanResend] = useState(false);
    const [resendCount, setResendCount] = useState(0);

    /* ── Wrong-attempt lock ── */
    const [attempts, setAttempts] = useState(0);
    const [lockSeconds, setLockSeconds] = useState(0);

    /* ── Refs for focus management ── */
    const inputRefs = useRef([]);

    /* Focus first box on mount */
    useEffect(() => { inputRefs.current[0]?.focus(); }, []);

    /* ── 60-second countdown ── */
    useEffect(() => {
        if (timeLeft <= 0) { setCanResend(true); return; }
        const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
        return () => clearTimeout(t);
    }, [timeLeft]);

    /* ── Wrong-attempt cool-down ── */
    useEffect(() => {
        if (lockSeconds <= 0) return;
        const t = setTimeout(() => setLockSeconds((s) => s - 1), 1000);
        return () => clearTimeout(t);
    }, [lockSeconds]);

    /* ────────────────────────────────
       OTP Input Handlers
    ──────────────────────────────── */
    const handleChange = useCallback((e, index) => {
        const val = e.target.value.replace(/\D/g, "").slice(-1); // keep last digit only
        if (!val) return;

        setDigits((prev) => {
            const next = [...prev];
            next[index] = val;
            return next;
        });
        setError("");

        /* Auto-advance */
        if (index < OTP_LENGTH - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    }, []);

    const handleKeyDown = useCallback((e, index) => {
        if (e.key === "Backspace") {
            e.preventDefault();
            if (digits[index]) {
                /* Clear current */
                setDigits((prev) => { const n = [...prev]; n[index] = ""; return n; });
            } else if (index > 0) {
                /* Move to previous */
                inputRefs.current[index - 1]?.focus();
                setDigits((prev) => { const n = [...prev]; n[index - 1] = ""; return n; });
            }
        }
        if (e.key === "ArrowLeft" && index > 0) inputRefs.current[index - 1]?.focus();
        if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) inputRefs.current[index + 1]?.focus();
    }, [digits]);

    /* Paste support – split across all boxes */
    const handlePaste = useCallback((e) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
        if (!pasted) return;
        const next = Array(OTP_LENGTH).fill("");
        pasted.split("").forEach((ch, i) => { next[i] = ch; });
        setDigits(next);
        /* Focus last filled box */
        const lastIdx = Math.min(pasted.length, OTP_LENGTH - 1);
        inputRefs.current[lastIdx]?.focus();
    }, []);

    /* ────────────────────────────────
       Verify OTP
    ──────────────────────────────── */
    const handleVerify = async () => {
        const entered = digits.join("");
        if (entered.length < OTP_LENGTH) {
            setError(`Please enter all ${OTP_LENGTH} digits.`);
            return;
        }
        if (timeLeft <= 0) {
            setError("Your OTP has expired. Please resend.");
            return;
        }
        if (lockSeconds > 0) {
            setError(`Too many attempts. Try again in ${lockSeconds}s.`);
            return;
        }

        setIsLoading(true);
        await new Promise((r) => setTimeout(r, 800)); // simulate API latency

        /*
         * ─── MOCK check ──────────────────────────────────────────────────
         * In production, replace this with:
         *   const res = await fetch('/api/auth/verify-otp', {
         *     method: 'POST', body: JSON.stringify({ mobile, otp: entered }),
         *   });
         *   if (!res.ok) throw new Error('Invalid OTP');
         *   const { token } = await res.json();
         *   onVerified(token);
         * ─────────────────────────────────────────────────────────────────
         */
        if (entered === generatedOtp) {
            setSuccess(true);
            setTimeout(() => onVerified(), 800); // brief success flash
        } else {
            const newAttempts = attempts + 1;
            setAttempts(newAttempts);
            setDigits(Array(OTP_LENGTH).fill("")); // clear boxes after failure
            inputRefs.current[0]?.focus();

            if (newAttempts >= MAX_ATTEMPTS) {
                setLockSeconds(30);
                setError(`Too many incorrect attempts. Locked for 30 seconds.`);
            } else {
                setError(`Incorrect OTP. ${MAX_ATTEMPTS - newAttempts} attempt(s) remaining.`);
            }
        }
        setIsLoading(false);
    };

    /* ────────────────────────────────
       Resend OTP
    ──────────────────────────────── */
    const handleResend = async () => {
        if (!canResend || resendCount >= MAX_RESENDS) return;
        setIsLoading(true);
        await new Promise((r) => setTimeout(r, 800));
        const newOtp = generateMockOtp();
        onResend(newOtp);
        setDigits(Array(OTP_LENGTH).fill(""));
        setError("");
        setAttempts(0);
        setLockSeconds(0);
        setTimeLeft(OTP_TTL);
        setCanResend(false);
        setResendCount((c) => c + 1);
        setIsLoading(false);
        inputRefs.current[0]?.focus();
    };

    /* ── Derived ── */
    const isFilled = digits.every((d) => d !== "");
    const isLocked = lockSeconds > 0;
    const formatTime = (s) => `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

    return (
        <div className="w-full">

            {/* ── Back button ── */}
            <button
                onClick={onBack}
                className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-6 transition-colors cursor-pointer group"
            >
                <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform" />
                Back
            </button>

            {/* ── Header ── */}
            <div className="flex flex-col items-center mb-7">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-all duration-500 ${success
                        ? "bg-emerald-600 shadow-xl shadow-emerald-600/30 scale-110"
                        : "bg-indigo-100 dark:bg-indigo-600/20 border border-indigo-200 dark:border-indigo-500/30"
                    }`}>
                    {success
                        ? <ShieldCheck size={26} className="text-white" />
                        : <Smartphone size={24} className="text-indigo-600 dark:text-indigo-400" />
                    }
                </div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    {success ? "Verified! 🎉" : "Enter OTP"}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 text-center">
                    {success
                        ? "Signing you in…"
                        : <>We sent a 6-digit code to <span className="font-semibold text-slate-700 dark:text-slate-300">+91 {mobile}</span></>
                    }
                </p>
            </div>

            {/*
       * ─── DEV MODE BANNER ────────────────────────────────────────────────────
       * Shows the OTP so you can test without a real SMS gateway.
       * REMOVE THIS ENTIRE BLOCK before deploying to production.
       * ──────────────────────────────────────────────────────────────────────
       */}
            {!success && (
                <div className="mb-5 flex items-center gap-3 px-4 py-3 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 rounded-xl">
                    <span className="text-lg">🛠</span>
                    <div className="min-w-0">
                        <p className="text-[10px] font-semibold text-amber-700 dark:text-amber-400 uppercase tracking-wider">Dev Mode</p>
                        <p className="text-sm font-bold text-amber-800 dark:text-amber-300 tracking-[0.25em] mt-0.5 font-mono">
                            {generatedOtp}
                        </p>
                    </div>
                    <p className="text-[10px] text-amber-600 dark:text-amber-500 ml-auto leading-relaxed text-right hidden sm:block">
                        Remove this<br />in production
                    </p>
                </div>
            )}

            {/* ── OTP digit boxes ── */}
            {!success && (
                <div className="space-y-5">
                    <div className="flex gap-2.5 justify-center" onPaste={handlePaste}>
                        {digits.map((digit, i) => (
                            <input
                                key={i}
                                ref={(el) => { inputRefs.current[i] = el; }}
                                id={`otp-box-${i}`}
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => handleChange(e, i)}
                                onKeyDown={(e) => handleKeyDown(e, i)}
                                disabled={isLoading || isLocked}
                                className={`
                  w-11 h-14 text-center text-xl font-bold rounded-xl border-2 outline-none
                  bg-white dark:bg-[#1e2033]
                  transition-all duration-200
                  ${digit
                                        ? "border-indigo-500 text-indigo-700 dark:text-indigo-300 shadow-[0_0_0_3px_rgba(99,102,241,0.15)]"
                                        : "border-slate-200 dark:border-[#2a2d3e] text-slate-800 dark:text-slate-200 focus:border-indigo-400 dark:focus:border-indigo-500/70"
                                    }
                  ${isLocked ? "opacity-50 cursor-not-allowed" : ""}
                  ${error ? "border-rose-400 dark:border-rose-500/60" : ""}
                `}
                            />
                        ))}
                    </div>

                    {/* Error */}
                    {error && (
                        <p className="text-xs text-rose-500 dark:text-rose-400 text-center flex items-center justify-center gap-1">
                            <span>⚠</span> {error}
                        </p>
                    )}

                    {/* Timer + Resend row */}
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                        <span>
                            {timeLeft > 0
                                ? <>Code expires in <span className={`font-semibold tabular-nums ${timeLeft <= 10 ? "text-rose-500 dark:text-rose-400" : "text-slate-700 dark:text-slate-300"}`}>{formatTime(timeLeft)}</span></>
                                : <span className="text-rose-500 dark:text-rose-400">OTP expired</span>
                            }
                        </span>

                        {/* Resend */}
                        {resendCount < MAX_RESENDS ? (
                            <button
                                onClick={handleResend}
                                disabled={!canResend || isLoading}
                                className={`flex items-center gap-1 font-medium transition-colors cursor-pointer ${canResend && !isLoading
                                        ? "text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
                                        : "opacity-40 cursor-not-allowed"
                                    }`}
                            >
                                <RefreshCw size={11} className={isLoading ? "animate-spin" : ""} />
                                Resend OTP {resendCount > 0 && `(${MAX_RESENDS - resendCount} left)`}
                            </button>
                        ) : (
                            <span className="text-rose-400 dark:text-rose-500 text-[11px]">Max resends reached</span>
                        )}
                    </div>

                    {/* Lock timer */}
                    {isLocked && (
                        <p className="text-xs text-center text-rose-500 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/25 rounded-xl py-2.5">
                            🔒 Account locked. Try again in <span className="font-bold tabular-nums">{lockSeconds}s</span>
                        </p>
                    )}

                    {/* Verify button */}
                    <button
                        id="verify-otp-btn"
                        onClick={handleVerify}
                        disabled={!isFilled || isLoading || isLocked}
                        className={`
              w-full flex items-center justify-center gap-2 py-3.5 rounded-xl
              text-sm font-semibold transition-all duration-200 cursor-pointer
              ${isFilled && !isLoading && !isLocked
                                ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/25 hover:shadow-indigo-500/30 active:scale-[.98]"
                                : "bg-slate-100 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] text-slate-400 dark:text-slate-500 cursor-not-allowed"
                            }
            `}
                    >
                        {isLoading ? (
                            <>
                                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                                Verifying…
                            </>
                        ) : (
                            <>
                                <ShieldCheck size={15} />
                                Verify OTP
                            </>
                        )}
                    </button>
                </div>
            )}
        </div>
    );
};

export default OtpVerification;
