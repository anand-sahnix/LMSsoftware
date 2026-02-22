/**
 * CourseCard – Light & Dark theme aware.
 * Status badges and progress tints adapted for both modes.
 */

import React from "react";
import { User, CheckCircle2, ArrowRight } from "lucide-react";

const COLOR = {
    indigo: {
        bg: "bg-indigo-50     dark:bg-indigo-600/15",
        border: "border-indigo-200 dark:border-indigo-500/25",
        text: "text-indigo-600  dark:text-indigo-400",
        bar: "from-indigo-600 to-violet-500",
    },
    violet: {
        bg: "bg-violet-50     dark:bg-violet-600/15",
        border: "border-violet-200 dark:border-violet-500/25",
        text: "text-violet-600  dark:text-violet-400",
        bar: "from-violet-600 to-fuchsia-500",
    },
    amber: {
        bg: "bg-amber-50    dark:bg-amber-500/15",
        border: "border-amber-200 dark:border-amber-400/25",
        text: "text-amber-600 dark:text-amber-400",
        bar: "from-amber-500 to-orange-400",
    },
    emerald: {
        bg: "bg-emerald-50     dark:bg-emerald-600/15",
        border: "border-emerald-200 dark:border-emerald-500/25",
        text: "text-emerald-600  dark:text-emerald-400",
        bar: "from-emerald-500 to-teal-400",
    },
    rose: {
        bg: "bg-rose-50     dark:bg-rose-600/15",
        border: "border-rose-200 dark:border-rose-500/25",
        text: "text-rose-600  dark:text-rose-400",
        bar: "from-rose-500 to-pink-400",
    },
    cyan: {
        bg: "bg-cyan-50     dark:bg-cyan-600/15",
        border: "border-cyan-200 dark:border-cyan-500/25",
        text: "text-cyan-600  dark:text-cyan-400",
        bar: "from-cyan-500 to-sky-400",
    },
};

const STATUS_CONFIG = {
    ongoing: {
        label: "Ongoing",
        cls: "bg-amber-50 dark:bg-amber-500/15 border-amber-200 dark:border-amber-400/30 text-amber-600 dark:text-amber-400",
    },
    completed: {
        label: "Completed",
        cls: "bg-emerald-50 dark:bg-emerald-600/15 border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400",
    },
    "not-started": {
        label: "Not Started",
        cls: "bg-slate-100 dark:bg-slate-700/30 border-slate-200 dark:border-slate-600/40 text-slate-500 dark:text-slate-400",
    },
};

/* ── Button label + style per status ── */
const BTN_CONFIG = {
    ongoing: { label: "Continue", style: (c) => `${c.bg} ${c.border} ${c.text} hover:brightness-95 dark:hover:brightness-125` },
    completed: { label: "Review Course", style: () => "bg-emerald-50 dark:bg-emerald-600/10 border-emerald-200 dark:border-emerald-500/25 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-600/20" },
    "not-started": { label: "Start Course", style: () => "bg-slate-100 dark:bg-[#1e2033] border-slate-200 dark:border-[#2a2d3e] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#252840]" },
};

const CourseCard = ({ course, onOpen }) => {
    const { title, instructor, progress, status, tag, color, emoji, totalLessons, completedLessons } = course;
    const c = COLOR[color] ?? COLOR.indigo;
    const st = STATUS_CONFIG[status] ?? STATUS_CONFIG.ongoing;
    const btn = BTN_CONFIG[status] ?? BTN_CONFIG.ongoing;
    const done = status === "completed";


    return (
        <div
            className={`
        flex flex-col gap-4 p-4 rounded-2xl border
        bg-white dark:bg-[#13151f]
        ${c.border}
        hover:scale-[1.02] hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-black/30
        transition-all duration-250 cursor-pointer animate-fade-in-up group
      `}
            onClick={onOpen}
        >
            {/* ── Top row ── */}
            <div className="flex items-start justify-between">
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center text-2xl shadow-sm ${c.bg} ${c.border}`}>
                    {emoji}
                </div>
                <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border ${st.cls}`}>
                    {done && <CheckCircle2 size={10} className="inline mr-1 -mt-px" />}
                    {st.label}
                </span>
            </div>

            {/* ── Title + tag ── */}
            <div className="flex-1">
                <h3 className={`text-sm font-bold text-slate-900 dark:text-white leading-snug group-hover:${c.text} transition-colors`}>
                    {title}
                </h3>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">{tag}</p>
            </div>

            {/* ── Instructor ── */}
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500">
                <User size={11} />
                <span>{instructor}</span>
            </div>

            {/* ── Progress bar ── */}
            <div>
                <div className="flex items-center justify-between text-[11px] mb-1.5">
                    <span className="text-slate-400 dark:text-slate-500">{completedLessons}/{totalLessons} lessons</span>
                    <span className={`font-semibold ${c.text}`}>{progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 dark:bg-[#1e2033] rounded-full overflow-hidden">
                    <div
                        className={`h-full bg-gradient-to-r ${c.bar} rounded-full transition-all duration-700`}
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {/* ── Action button ── */}
            <button
                className={`
          w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold
          border transition-all duration-200 cursor-pointer
          ${btn.style(c)}
        `}
                onClick={(e) => { e.stopPropagation(); onOpen?.(); }}
            >
                {done && <CheckCircle2 size={11} />}
                {btn.label}
                <ArrowRight size={12} />
            </button>
        </div>
    );
};

export default CourseCard;
