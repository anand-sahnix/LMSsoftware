/**
 * MessageBubble – Light & Dark theme aware.
 * Role colour map updated with light/dark pairs.
 */

import React from "react";

/* ── Role → colour mapping (light + dark) ── */
const ROLE_STYLES = {
    mentor: {
        bubble: "bg-indigo-50 dark:bg-indigo-600/20 border border-indigo-200 dark:border-indigo-500/25 text-slate-800 dark:text-slate-200",
        avatar: "bg-indigo-600 text-white",
        nameColor: "text-indigo-600 dark:text-indigo-400",
        label: "Mentor",
        labelColor: "bg-indigo-50 dark:bg-indigo-600/20 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-500/30",
    },
    student: {
        bubble: "bg-slate-100 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] text-slate-800 dark:text-slate-200",
        avatar: "bg-violet-600 text-white",
        nameColor: "text-violet-600 dark:text-violet-400",
        label: "Student",
        labelColor: "bg-violet-50 dark:bg-violet-600/15 text-violet-600 dark:text-violet-400 border-violet-200 dark:border-violet-500/30",
    },
    self: {
        bubble: "bg-indigo-100 dark:bg-indigo-700/30 border border-indigo-200 dark:border-indigo-500/35 text-slate-800 dark:text-slate-100",
        avatar: "bg-emerald-600 text-white",
        nameColor: "text-emerald-600 dark:text-emerald-400",
        label: "You",
        labelColor: "bg-emerald-50 dark:bg-emerald-600/15 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30",
    },
};

const MessageBubble = ({ message, index = 0 }) => {
    const { sender, avatar, role, text, time, reactions } = message;
    const isSelf = role === "self";
    const styles = ROLE_STYLES[role] || ROLE_STYLES.student;

    return (
        <div
            className={`flex gap-3 animate-fade-in-up ${isSelf ? "flex-row-reverse" : "flex-row"}`}
            style={{ animationDelay: `${index * 40}ms` }}
        >
            {/* ── Avatar ── */}
            <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 shadow-md ${styles.avatar}`}
                title={sender}
            >
                {avatar}
            </div>

            {/* ── Message body ── */}
            <div className={`flex flex-col gap-1 max-w-[72%] sm:max-w-[65%] ${isSelf ? "items-end" : "items-start"}`}>
                {/* Sender + badge + time */}
                <div className={`flex items-center gap-2 text-xs flex-wrap ${isSelf ? "flex-row-reverse" : "flex-row"}`}>
                    <span className={`font-semibold ${styles.nameColor}`}>{sender}</span>
                    <span className={`border px-1.5 py-0.5 rounded-full text-[10px] font-medium ${styles.labelColor}`}>
                        {styles.label}
                    </span>
                    <span className="text-slate-400 dark:text-slate-500">{time}</span>
                </div>

                {/* Bubble */}
                <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${styles.bubble} ${isSelf ? "rounded-tr-sm" : "rounded-tl-sm"}`}>
                    {text}
                </div>

                {/* Reactions */}
                {reactions && reactions.length > 0 && (
                    <div className={`flex gap-1.5 mt-0.5 flex-wrap ${isSelf ? "justify-end" : "justify-start"}`}>
                        {reactions.map((reaction, i) => (
                            <button
                                key={i}
                                className="flex items-center gap-1 bg-slate-100 dark:bg-[#1a1d2a] border border-slate-200 dark:border-[#2a2d3e] hover:border-indigo-300 dark:hover:border-indigo-500/40 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 text-xs text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-300 px-2 py-0.5 rounded-full transition-all duration-200 cursor-pointer"
                            >
                                {reaction}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MessageBubble;
