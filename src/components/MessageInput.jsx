/**
 * MessageInput – Light & Dark theme aware.
 */

import React, { useState, useRef, useEffect } from "react";
import { Send, Smile, Paperclip } from "lucide-react";

const EMOJI_LIST = ["😊", "👍", "🔥", "💡", "🙌", "✅", "❓", "🎯", "📚", "⚡"];

const MessageInput = ({ onSend }) => {
    const [text, setText] = useState("");
    const [showEmoji, setShowEmoji] = useState(false);
    const textareaRef = useRef(null);
    const emojiRef = useRef(null);

    /* ── Auto-resize textarea ── */
    useEffect(() => {
        const ta = textareaRef.current;
        if (!ta) return;
        ta.style.height = "auto";
        ta.style.height = Math.min(ta.scrollHeight, 120) + "px";
    }, [text]);

    /* ── Close emoji picker on outside click ── */
    useEffect(() => {
        const handler = (e) => {
            if (emojiRef.current && !emojiRef.current.contains(e.target)) {
                setShowEmoji(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const handleSend = () => {
        const trimmed = text.trim();
        if (!trimmed) return;
        onSend?.(trimmed);
        setText("");
        setShowEmoji(false);
        if (textareaRef.current) textareaRef.current.style.height = "auto";
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const insertEmoji = (emoji) => {
        setText((prev) => prev + emoji);
        textareaRef.current?.focus();
    };

    return (
        <div className="bg-white dark:bg-[#13151f] border-t border-slate-200 dark:border-[#2a2d3e] px-4 py-3">

            {/* ── Emoji picker popup ── */}
            {showEmoji && (
                <div
                    ref={emojiRef}
                    className="absolute bottom-20 left-6 bg-white dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] rounded-xl p-3 shadow-2xl shadow-black/10 dark:shadow-black/40 z-10 animate-fade-in-up"
                >
                    <div className="flex flex-wrap gap-2 max-w-[220px]">
                        {EMOJI_LIST.map((e) => (
                            <button
                                key={e}
                                onClick={() => insertEmoji(e)}
                                className="text-xl hover:scale-125 transition-transform duration-150 cursor-pointer"
                            >
                                {e}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* ── Input row ── */}
            <div className="flex items-end gap-2">
                {/* Secondary action buttons */}
                <div className="flex items-center gap-1 pb-1">
                    {/* Emoji toggle */}
                    <button
                        onClick={() => setShowEmoji((prev) => !prev)}
                        className={`w-8 h-8 flex items-center justify-center rounded-lg border transition-all duration-200 cursor-pointer ${showEmoji
                                ? "bg-amber-100 dark:bg-amber-500/20 border-amber-300 dark:border-amber-500/40 text-amber-600 dark:text-amber-400"
                                : "bg-slate-100 dark:bg-[#1e2033] border-slate-200 dark:border-[#2a2d3e] text-slate-400 dark:text-slate-400 hover:text-amber-500 dark:hover:text-amber-400 hover:border-amber-300 dark:hover:border-amber-500/30"
                            }`}
                        title="Emoji"
                    >
                        <Smile size={15} />
                    </button>

                    {/* Attachment */}
                    <button
                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-500/30 transition-all duration-200 cursor-pointer"
                        title="Attach file"
                    >
                        <Paperclip size={15} />
                    </button>
                </div>

                {/* Textarea wrapper */}
                <div className="flex-1 input-glow bg-slate-100 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] rounded-xl px-3 py-2 transition-all duration-200">
                    <textarea
                        ref={textareaRef}
                        rows={1}
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask a question or join the discussion… (Enter to send)"
                        className="w-full bg-transparent text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 resize-none outline-none leading-relaxed"
                        style={{ maxHeight: "120px", overflowY: "auto" }}
                    />
                </div>

                {/* Send button */}
                <button
                    onClick={handleSend}
                    disabled={!text.trim()}
                    className={`w-10 h-10 flex items-center justify-center rounded-xl shrink-0 mb-0.5 transition-all duration-200 cursor-pointer ${text.trim()
                            ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg hover:shadow-indigo-500/30 hover:scale-105 active:scale-95"
                            : "bg-slate-100 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] text-slate-300 dark:text-slate-600 cursor-not-allowed"
                        }`}
                    title="Send message (Enter)"
                >
                    <Send size={16} />
                </button>
            </div>

            {/* ── Helper text ── */}
            <p className="text-[11px] text-slate-400 dark:text-slate-600 mt-1.5 pl-24">
                Press <kbd className="bg-slate-200 dark:bg-[#2a2d3e] border border-slate-300 dark:border-[#3b4060] text-slate-500 dark:text-slate-400 px-1 py-0.5 rounded text-[10px]">Enter</kbd> to send &nbsp;·&nbsp;
                <kbd className="bg-slate-200 dark:bg-[#2a2d3e] border border-slate-300 dark:border-[#3b4060] text-slate-500 dark:text-slate-400 px-1 py-0.5 rounded text-[10px]">Shift+Enter</kbd> for new line
            </p>
        </div>
    );
};

export default MessageInput;
