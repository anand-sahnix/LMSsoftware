/**
 * CertificatePage.jsx
 * ────────────────────
 * Certificates hub accessible via the "Certs" sidebar nav item.
 *
 * Sections:
 *   1. Page header + stats strip
 *   2. Certificate card grid (earned / in-progress / locked)
 *   3. CertificateModal – full-screen preview + PDF download
 *
 * Props:
 *   onOpenCourse(courseId)  – navigate to Course Detail page
 */

import React, { useState, useRef, useCallback } from "react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import {
    Award, Lock, Download, X, Loader2, Share2, Trophy,
    ArrowRight, CheckCircle2, Flame,
} from "lucide-react";
import { allCourses } from "../data/coursesData";
import { useAuth } from "../context/AuthContext";
import CertificateTemplate from "./CertificateTemplate";

/* ── Helpers ────────────────────────────────────────── */
const CERT_W = 900;
const CERT_H = 636;

function generateCertId(courseId) {
    const n = ((courseId * 7919 + 31337) % 1000000).toString().padStart(6, "0");
    return `EDUV-${n.slice(0, 3)}-${n.slice(3)}-${new Date().getFullYear()}`;
}

const TODAY = new Date().toLocaleDateString("en-US", {
    day: "numeric", month: "long", year: "numeric",
});

/* ═══════════════════════════════════════════
   1. Certificate Card  (earned / locked)
═══════════════════════════════════════════ */
const CertCard = ({ course, onView, onOpenCourse }) => {
    const earned = course.status === "completed" || course.progress >= 100;
    const inProgress = !earned && course.progress > 0;

    if (earned) {
        return (
            <div className="bg-white dark:bg-[#13151f] border border-emerald-200 dark:border-emerald-500/30 rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-md hover:shadow-emerald-500/10 transition-all duration-200 group">
                <div className="h-1 bg-gradient-to-r from-emerald-400 to-teal-400" />
                <div className="p-5 flex-1 space-y-3">
                    <div className="flex items-start justify-between">
                        <span className="text-3xl">{course.emoji}</span>
                        <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-600/15 border border-emerald-200 dark:border-emerald-500/25 text-emerald-600 dark:text-emerald-400">
                            <Trophy size={9} /> CERTIFIED
                        </span>
                    </div>
                    <div>
                        <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-0.5 leading-snug">{course.title}</p>
                        <p className="text-[11px] text-slate-400 dark:text-slate-500">{course.instructor} · {course.level}</p>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                        <CheckCircle2 size={11} /> Completed · {TODAY}
                    </div>
                    <p className="text-[10px] font-mono text-slate-300 dark:text-slate-600">{generateCertId(course.id)}</p>
                </div>
                <div className="px-5 pb-5 flex gap-2">
                    <button
                        onClick={() => onView(course)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/20 transition-all cursor-pointer active:scale-[.98]"
                    >
                        <Award size={12} /> View Certificate
                    </button>
                    <button className="p-2 rounded-xl border border-slate-200 dark:border-[#2a2d3e] text-slate-400 dark:text-slate-500 hover:text-indigo-500 hover:border-indigo-300 dark:hover:border-indigo-500/40 transition-all cursor-pointer">
                        <Share2 size={13} />
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={`bg-white dark:bg-[#13151f] border rounded-2xl overflow-hidden flex flex-col ${inProgress ? "border-amber-200 dark:border-amber-400/25" : "border-slate-200 dark:border-[#2a2d3e]"}`}>
            <div className={`h-1 ${inProgress ? "bg-gradient-to-r from-amber-400 to-orange-400" : "bg-slate-100 dark:bg-[#1e2033]"}`} />
            <div className="p-5 flex-1 space-y-3">
                <div className="flex items-start justify-between">
                    <span className="text-3xl opacity-40">{course.emoji}</span>
                    <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] text-slate-400 dark:text-slate-500">
                        <Lock size={9} /> LOCKED
                    </span>
                </div>
                <div>
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-0.5 leading-snug">{course.title}</p>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500">{course.instructor} · {course.level}</p>
                </div>
                <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] text-slate-400">
                        <span>Progress to unlock</span>
                        <span className="font-bold tabular-nums">{course.progress}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 dark:bg-[#1e2033] rounded-full overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all ${inProgress ? "bg-gradient-to-r from-amber-400 to-orange-400" : "bg-slate-200 dark:bg-slate-700"}`}
                            style={{ width: `${course.progress}%` }}
                        />
                    </div>
                    <p className="text-[10px] text-slate-400 dark:text-slate-600">Complete all lessons to earn this certificate</p>
                </div>
            </div>
            <div className="px-5 pb-5">
                <button
                    onClick={() => onOpenCourse?.(course.id)}
                    className={`w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${inProgress
                        ? "bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-400/25 text-amber-700 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-500/20"
                        : "bg-slate-50 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#252840]"}`}
                >
                    {inProgress ? "Continue Course" : "Start Course"} <ArrowRight size={11} />
                </button>
            </div>
        </div>
    );
};

/* ═══════════════════════════════════════════
   2. Certificate Preview Modal
═══════════════════════════════════════════ */
const CertModal = ({ cert, onClose }) => {
    const captureRef = useRef(null);
    const [busy, setBusy] = useState(false);

    /* Fit certificate width to viewport */
    const scale = Math.min(0.76, (window.innerWidth - 96) / CERT_W);

    const handleDownload = useCallback(async () => {
        if (!captureRef.current) return;
        setBusy(true);
        try {
            const canvas = await html2canvas(captureRef.current, {
                scale: 2,
                useCORS: true,
                allowTaint: true,
                backgroundColor: "#fefefe",
                logging: false,
            });
            const img = canvas.toDataURL("image/jpeg", 0.96);
            const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
            const pw = pdf.internal.pageSize.getWidth();
            const ph = pdf.internal.pageSize.getHeight();
            pdf.addImage(img, "JPEG", 0, 0, pw, ph);
            pdf.save(`EduVerse-Certificate-${cert.certId}.pdf`);
        } catch (err) {
            console.error("PDF error – falling back to print:", err);
            window.print();
        } finally {
            setBusy(false);
        }
    }, [cert]);

    return (
        <div
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className="bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] rounded-2xl shadow-2xl shadow-black/40 overflow-hidden w-full max-w-5xl flex flex-col animate-fade-in-up">

                {/* Modal header */}
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 dark:border-[#1e2033] shrink-0">
                    <div className="flex items-center gap-2">
                        <Award size={15} className="text-emerald-500" />
                        <span className="text-sm font-bold text-slate-800 dark:text-slate-200">Certificate Preview</span>
                        <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] px-2 py-0.5 rounded-md">{cert.certId}</span>
                    </div>
                    <button onClick={onClose} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1e2033] hover:text-slate-700 dark:hover:text-white transition-all cursor-pointer">
                        <X size={15} />
                    </button>
                </div>

                {/* Scaled certificate preview */}
                <div className="px-6 py-5 bg-slate-100 dark:bg-[#0a0c14] flex justify-center overflow-auto">
                    <div
                        style={{ width: CERT_W * scale, height: CERT_H * scale, overflow: "hidden", borderRadius: 4, boxShadow: "0 20px 60px rgba(0,0,0,0.35)" }}
                    >
                        <div style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}>
                            <CertificateTemplate cert={cert} />
                        </div>
                    </div>
                </div>

                {/* Action bar */}
                <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-100 dark:border-[#1e2033] shrink-0 flex-wrap gap-3">
                    <p className="text-[11px] text-slate-400 dark:text-slate-500">
                        A4 Landscape · PDF · EduVerse certified
                    </p>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-[#2a2d3e] text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#1e2033] transition-all cursor-pointer"
                        >
                            Close
                        </button>
                        <button
                            onClick={handleDownload}
                            disabled={busy}
                            className="flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white shadow-md shadow-indigo-600/25 transition-all cursor-pointer active:scale-[.98]"
                        >
                            {busy ? <Loader2 size={13} className="animate-spin" /> : <Download size={13} />}
                            {busy ? "Generating…" : "Download PDF"}
                        </button>
                    </div>
                </div>
            </div>

            {/* Hidden full-size cert for html2canvas capture */}
            <div style={{ position: "fixed", left: 0, top: "-9999px", zIndex: -1, pointerEvents: "none" }}>
                <CertificateTemplate ref={captureRef} cert={cert} />
            </div>
        </div>
    );
};

/* ═══════════════════════════════════════════
   3. Main Page
═══════════════════════════════════════════ */
const CertificatePage = ({ onOpenCourse }) => {
    const { user } = useAuth();
    const studentName = user?.name ?? "Your Name";

    const [activeCert, setActiveCert] = useState(null);

    const earned = allCourses.filter((c) => c.status === "completed" || c.progress >= 100);
    const inProgress = allCourses.filter((c) => c.status !== "completed" && c.progress > 0 && c.progress < 100);
    const notStarted = allCourses.filter((c) => c.progress === 0);

    /* Build cert data object for the template */
    const buildCert = useCallback((course) => ({
        studentName,
        courseName: course.title,
        instructorName: course.instructor,
        category: course.category,
        level: course.level,
        completionDate: TODAY,
        certId: generateCertId(course.id),
    }), [studentName]);

    const handleView = (course) => setActiveCert(buildCert(course));

    const STATS = [
        { label: "Earned", value: earned.length, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-600/10", border: "border-emerald-200 dark:border-emerald-500/20" },
        { label: "In Progress", value: inProgress.length, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-500/10", border: "border-amber-200 dark:border-amber-400/20" },
        { label: "Locked", value: notStarted.length, color: "text-slate-500 dark:text-slate-400", bg: "bg-slate-50 dark:bg-[#1e2033]", border: "border-slate-200 dark:border-[#2a2d3e]" },
        { label: "Total", value: allCourses.length, color: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-50 dark:bg-indigo-600/10", border: "border-indigo-200 dark:border-indigo-500/20" },
    ];

    return (
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-50 dark:bg-[#0f1117]">

            {/* ── Header ── */}
            <header className="bg-white dark:bg-[#13151f] border-b border-slate-200 dark:border-[#2a2d3e] px-6 py-4 shrink-0">
                <div className="flex items-center gap-3 flex-wrap">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-400/30 flex items-center justify-center shrink-0">
                        <Award size={18} className="text-amber-500" />
                    </div>
                    <div>
                        <h1 className="text-base font-bold text-slate-900 dark:text-white leading-tight">My Certificates</h1>
                        <p className="text-xs text-slate-400 dark:text-slate-500">Complete courses to earn official certificates</p>
                    </div>
                    {earned.length > 0 && (
                        <div className="ml-auto flex items-center gap-2 bg-emerald-50 dark:bg-emerald-600/15 border border-emerald-200 dark:border-emerald-500/25 rounded-xl px-3 py-1.5">
                            <Flame size={13} className="text-emerald-500" />
                            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">{earned.length} certificate{earned.length !== 1 && "s"} earned</span>
                        </div>
                    )}
                </div>
            </header>

            {/* ── Scrollable body ── */}
            <main className="flex-1 overflow-y-auto px-5 sm:px-6 py-6 space-y-6">

                {/* Stats strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {STATS.map(({ label, value, color, bg, border }) => (
                        <div key={label} className={`flex items-center gap-3 px-4 py-3 rounded-2xl border ${bg} ${border}`}>
                            <p className={`text-2xl font-extrabold tabular-nums ${color}`}>{value}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                        </div>
                    ))}
                </div>

                {/* Earned certificates */}
                {earned.length > 0 && (
                    <section>
                        <h2 className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2 mb-3">
                            <Trophy size={14} className="text-amber-500" /> Earned Certificates
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                            {earned.map((c) => (
                                <CertCard key={c.id} course={c} onView={handleView} onOpenCourse={onOpenCourse} />
                            ))}
                        </div>
                    </section>
                )}

                {/* In-progress */}
                {inProgress.length > 0 && (
                    <section>
                        <h2 className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2 mb-3">
                            <Flame size={14} className="text-amber-500" /> In Progress — keep going!
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                            {inProgress.map((c) => (
                                <CertCard key={c.id} course={c} onView={handleView} onOpenCourse={onOpenCourse} />
                            ))}
                        </div>
                    </section>
                )}

                {/* Locked / not started */}
                {notStarted.length > 0 && (
                    <section>
                        <h2 className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2 mb-3">
                            <Lock size={14} className="text-slate-400" /> Not Started Yet
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                            {notStarted.map((c) => (
                                <CertCard key={c.id} course={c} onView={handleView} onOpenCourse={onOpenCourse} />
                            ))}
                        </div>
                    </section>
                )}

                <div className="h-6" />
            </main>

            {/* Preview Modal */}
            {activeCert && (
                <CertModal cert={activeCert} onClose={() => setActiveCert(null)} />
            )}
        </div>
    );
};

export default CertificatePage;
