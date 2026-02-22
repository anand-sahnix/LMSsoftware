/**
 * LiveSessionCard – Light & Dark theme aware.
 */

import React from "react";
import { Video, Clock, Users, Bell } from "lucide-react";

const COLOR = {
    indigo: {
        bg: "bg-indigo-50     dark:bg-indigo-600/15",
        border: "border-indigo-200 dark:border-indigo-500/25",
        text: "text-indigo-600  dark:text-indigo-400",
        btnBg: "bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/25",
    },
    amber: {
        bg: "bg-amber-50    dark:bg-amber-500/15",
        border: "border-amber-200 dark:border-amber-400/25",
        text: "text-amber-600 dark:text-amber-400",
        btnBg: "bg-amber-500 hover:bg-amber-400 shadow-amber-500/25",
    },
    emerald: {
        bg: "bg-emerald-50     dark:bg-emerald-600/15",
        border: "border-emerald-200 dark:border-emerald-500/25",
        text: "text-emerald-600  dark:text-emerald-400",
        btnBg: "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/20",
    },
};

const LiveSessionCard = ({ session, onJoin }) => {
    const { title, date, time, mentor, mentorInitials, course, participants, isLive, color } = session;
    const c = COLOR[color] ?? COLOR.indigo;

    return (
        <div
            className={`
        flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-2xl border
        bg-white dark:bg-[#13151f]
        ${c.border}
        hover:scale-[1.01] hover:shadow-lg hover:shadow-black/10 dark:hover:shadow-black/30
        transition-all duration-250 animate-fade-in-up
      `}
        >
            {/* ── Video icon ── */}
            <div className={`shrink-0 w-12 h-12 rounded-xl border flex items-center justify-center ${c.bg} ${c.border}`}>
                <Video size={20} className={c.text} />
            </div>

            {/* ── Info block ── */}
            <div className="flex-1 min-w-0 space-y-1">
                {/* Live / scheduled badge */}
                <div className="flex items-center gap-2 flex-wrap">
                    {isLive ? (
                        <span className="inline-flex items-center gap-1 bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-rose-600 dark:text-rose-400 text-[10px] font-bold px-2 py-0.5 rounded-full">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 dark:bg-rose-400 animate-pulse" />
                            LIVE NOW
                        </span>
                    ) : (
                        <span className={`inline-flex items-center gap-1 border text-[10px] font-semibold px-2 py-0.5 rounded-full ${c.bg} ${c.border} ${c.text}`}>
                            {date}
                        </span>
                    )}
                    <span className="text-[10px] text-slate-400 dark:text-slate-500">{course}</span>
                </div>

                {/* Title */}
                <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug truncate">{title}</h3>

                {/* Meta row */}
                <div className="flex items-center gap-4 flex-wrap text-[11px] text-slate-400 dark:text-slate-500">
                    <div className="flex items-center gap-1.5">
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center text-[8px] font-bold ${c.bg} ${c.border} ${c.text}`}>
                            {mentorInitials}
                        </div>
                        {mentor}
                    </div>
                    <div className="flex items-center gap-1"><Clock size={11} />{time}</div>
                    <div className="flex items-center gap-1"><Users size={11} />{participants} joined</div>
                </div>
            </div>

            {/* ── CTA ── */}
            <div className="shrink-0">
                {isLive ? (
                    <button
                        id={`join-session-${session.id}`}
                        onClick={onJoin}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white shadow-lg transition-all duration-200 cursor-pointer active:scale-95 ${c.btnBg}`}
                    >
                        <Video size={13} />
                        Join Now
                    </button>
                ) : (
                    <button
                        id={`remind-session-${session.id}`}
                        onClick={onJoin}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] hover:border-slate-300 dark:hover:border-slate-500 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all duration-200 cursor-pointer"
                    >
                        <Bell size={13} />
                        Remind Me
                    </button>
                )}
            </div>
        </div>
    );
};

export default LiveSessionCard;
