/**
 * DiscussionPanel – Light & Dark theme aware.
 * Typing indicator, separator, and empty state all updated.
 */

import React, { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";

/* ── Typing indicator dots ── */
const TypingIndicator = () => (
    <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold text-white shadow-md shrink-0">
            AM
        </div>
        <div className="bg-slate-100 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
            {[0, 1, 2].map((i) => (
                <span
                    key={i}
                    className="block w-2 h-2 rounded-full bg-indigo-500 dark:bg-indigo-400 pulse-dot"
                    style={{ animationDelay: `${i * 0.2}s` }}
                />
            ))}
            <span className="text-xs text-slate-400 dark:text-slate-400 ml-1">Mr. Arjun is typing…</span>
        </div>
    </div>
);

/* ── Date separator ── */
const DateSeparator = ({ label }) => (
    <div className="flex items-center gap-3 py-2">
        <div className="flex-1 h-px bg-slate-200 dark:bg-[#2a2d3e]" />
        <span className="text-[11px] text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-[#13151f] px-3 py-0.5 rounded-full border border-slate-200 dark:border-[#2a2d3e] shrink-0">
            {label}
        </span>
        <div className="flex-1 h-px bg-slate-200 dark:bg-[#2a2d3e]" />
    </div>
);

/* ── Empty state ── */
const EmptyState = () => (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-16">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-600/10 border border-indigo-200 dark:border-indigo-500/20 flex items-center justify-center text-3xl">
            💬
        </div>
        <div>
            <p className="text-slate-700 dark:text-slate-300 font-semibold">No messages yet</p>
            <p className="text-slate-400 dark:text-slate-500 text-sm mt-1">Be the first to start the discussion!</p>
        </div>
    </div>
);

const DiscussionPanel = ({ messages = [], isTyping = false }) => {
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    return (
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 flex flex-col gap-4 bg-slate-50 dark:bg-[#0f1117]">
            {messages.length === 0 ? (
                <EmptyState />
            ) : (
                <>
                    <DateSeparator label="Today · Module 3 Session" />
                    {messages.map((msg, index) => (
                        <MessageBubble key={msg.id} message={msg} index={index} />
                    ))}
                    {isTyping && <TypingIndicator />}
                </>
            )}
            <div ref={bottomRef} />
        </div>
    );
};

export default DiscussionPanel;
