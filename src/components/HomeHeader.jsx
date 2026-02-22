/**
 * HomeHeader Component – Light & Dark theme aware.
 * ThemeToggle is also in the Sidebar, but the search/notif/profile
 * header here uses the same paired light/dark Tailwind classes.
 */

import React, { useState } from "react";
import { Search, Bell, ChevronDown, Sun } from "lucide-react";

const NOTIFICATIONS = [
    { id: 1, text: "New lesson added in Module 3", time: "2m ago", unread: true },
    { id: 2, text: "Live session starts in 1 hour", time: "58m ago", unread: true },
    { id: 3, text: "Your assignment was graded", time: "3h ago", unread: false },
];

const HomeHeader = ({ userName = "Anand", date = "" }) => {
    const [bellOpen, setBellOpen] = useState(false);
    const [query, setQuery] = useState("");

    const displayDate = date || new Date().toLocaleDateString("en-IN", {
        weekday: "long", day: "numeric", month: "long", year: "numeric",
    });

    const unreadCount = NOTIFICATIONS.filter((n) => n.unread).length;

    return (
        <header className="w-full bg-white dark:bg-[#13151f] border-b border-slate-200 dark:border-[#2a2d3e] px-6 py-4 relative z-10">
            <div className="flex items-center justify-between gap-4 flex-wrap">

                {/* ── Left: Greeting ── */}
                <div className="flex items-center gap-3">
                    <div className="hidden sm:flex w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 items-center justify-center shrink-0">
                        <Sun size={18} className="text-amber-500 dark:text-amber-400" />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                            Welcome back, <span className="text-indigo-600 dark:text-indigo-400">{userName}</span> 👋
                        </h1>
                        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{displayDate}</p>
                    </div>
                </div>

                {/* ── Right: Search + Notifications + Avatar ── */}
                <div className="flex items-center gap-3">

                    {/* Search bar */}
                    <div className="relative hidden md:flex items-center">
                        <Search size={14} className="absolute left-3 text-slate-400 dark:text-slate-500 pointer-events-none" />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search courses, modules…"
                            className="bg-slate-100 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] focus:border-indigo-400 dark:focus:border-indigo-500/50 text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl pl-9 pr-4 py-2 w-56 outline-none transition-all duration-200 focus:w-72"
                        />
                    </div>

                    {/* Notification bell */}
                    <div className="relative">
                        <button
                            id="notif-btn"
                            onClick={() => setBellOpen((p) => !p)}
                            className={`w-9 h-9 flex items-center justify-center rounded-xl border transition-all duration-200 cursor-pointer relative ${bellOpen
                                    ? "bg-indigo-100 dark:bg-indigo-600/20 border-indigo-300 dark:border-indigo-500/40 text-indigo-600 dark:text-indigo-300"
                                    : "bg-slate-100 dark:bg-[#1e2033] border-slate-200 dark:border-[#2a2d3e] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-500"
                                }`}
                        >
                            <Bell size={15} />
                            {unreadCount > 0 && (
                                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 border border-white dark:border-[#13151f] rounded-full text-[9px] font-bold text-white flex items-center justify-center">
                                    {unreadCount}
                                </span>
                            )}
                        </button>

                        {/* Notification dropdown */}
                        {bellOpen && (
                            <div className="absolute right-0 top-11 w-72 bg-white dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] rounded-xl shadow-2xl shadow-black/10 dark:shadow-black/40 overflow-hidden animate-fade-in-up">
                                <div className="px-4 py-3 border-b border-slate-200 dark:border-[#2a2d3e] flex items-center justify-between">
                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Notifications</span>
                                    <span className="text-[10px] text-indigo-600 dark:text-indigo-400 cursor-pointer hover:underline">Mark all read</span>
                                </div>
                                {NOTIFICATIONS.map((n) => (
                                    <div
                                        key={n.id}
                                        className={`px-4 py-3 flex gap-3 border-b border-slate-100 dark:border-[#2a2d3e] last:border-0 hover:bg-slate-50 dark:hover:bg-[#252840] transition-colors cursor-pointer ${n.unread ? "bg-indigo-50/60 dark:bg-indigo-600/5" : ""
                                            }`}
                                    >
                                        {n.unread && (
                                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 shrink-0" />
                                        )}
                                        <div className={n.unread ? "" : "ml-3.5"}>
                                            <p className="text-xs text-slate-700 dark:text-slate-200 leading-snug">{n.text}</p>
                                            <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">{n.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Profile avatar */}
                    <button
                        id="profile-btn"
                        className="flex items-center gap-2 bg-slate-100 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] hover:border-slate-300 dark:hover:border-slate-500 text-sm rounded-xl px-2.5 py-1.5 transition-all duration-200 cursor-pointer group"
                    >
                        <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center text-[10px] font-bold text-white">
                            AK
                        </div>
                        <span className="hidden sm:block text-xs font-medium text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                            Anand
                        </span>
                        <ChevronDown size={12} className="text-slate-400 dark:text-slate-500" />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default HomeHeader;
