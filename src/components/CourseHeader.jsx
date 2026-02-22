/**
 * CourseHeader – Light & Dark theme aware.
 */

import React from "react";
import { BookOpen, Users, Bookmark, FileText, ChevronRight, Wifi } from "lucide-react";

const CourseHeader = ({
    courseName = "Full-Stack Web Development",
    moduleName = "Module 3 – Advanced React Patterns",
    topicName = "Context API & Custom Hooks",
    participants = 24,
}) => {
    return (
        <header className="w-full bg-white dark:bg-[#13151f] border-b border-slate-200 dark:border-[#2a2d3e] px-6 py-4">
            {/* ── Breadcrumb ── */}
            <nav className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 mb-2 flex-wrap">
                <BookOpen size={12} className="text-indigo-500 dark:text-indigo-400 shrink-0" />
                <span className="text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer">{courseName}</span>
                <ChevronRight size={12} />
                <span className="hover:text-slate-700 dark:hover:text-slate-300 cursor-pointer">{moduleName}</span>
                <ChevronRight size={12} />
                <span className="text-slate-600 dark:text-slate-300">{topicName}</span>
            </nav>

            {/* ── Main row ── */}
            <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3">
                    {/* Icon box */}
                    <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-600/20 border border-indigo-200 dark:border-indigo-500/30 flex items-center justify-center shrink-0">
                        <BookOpen size={18} className="text-indigo-600 dark:text-indigo-400" />
                    </div>

                    <div>
                        <h1 className="text-base font-bold text-slate-900 dark:text-white leading-tight">{topicName}</h1>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{moduleName}</p>
                    </div>

                    {/* Live badge */}
                    <span className="hidden sm:inline-flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold px-2.5 py-0.5 rounded-full ml-2">
                        <Wifi size={10} className="animate-pulse" />
                        LIVE
                    </span>
                </div>

                {/* Right: Stats + actions */}
                <div className="flex items-center gap-3">
                    {/* Participants pill */}
                    <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] text-slate-500 dark:text-slate-400 text-xs px-3 py-1.5 rounded-full">
                        <Users size={12} />
                        <span>{participants} Online</span>
                    </div>

                    {/* Resources button */}
                    <button className="hidden sm:flex items-center gap-1.5 bg-slate-100 dark:bg-[#1e2033] hover:bg-indigo-50 dark:hover:bg-indigo-600/20 border border-slate-200 dark:border-[#2a2d3e] hover:border-indigo-300 dark:hover:border-indigo-500/40 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-300 text-xs font-medium px-3 py-1.5 rounded-lg transition-all duration-200 cursor-pointer">
                        <FileText size={13} />
                        Resources
                    </button>

                    {/* Bookmark button */}
                    <button className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] hover:border-amber-300 dark:hover:border-amber-500/40 hover:bg-amber-50 dark:hover:bg-amber-500/10 text-slate-400 dark:text-slate-400 hover:text-amber-500 dark:hover:text-amber-400 transition-all duration-200 cursor-pointer">
                        <Bookmark size={14} />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default CourseHeader;
