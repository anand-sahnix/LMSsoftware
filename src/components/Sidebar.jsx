/**
 * Sidebar Component
 * ─────────────────
 * Left navigation panel – dark & light theme aware.
 * ThemeToggle button is placed in the user profile footer row.
 */

import React, { useState } from "react";
import {
    BookOpen, Home, Award, MessageSquare, BarChart2,
    Settings, LogOut, ChevronRight, Zap, Menu, X
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useAuth } from "../context/AuthContext";

const NAV_ITEMS = [
    { icon: Home, label: "Home", id: "home" },
    { icon: BookOpen, label: "My Courses", id: "courses" },
    { icon: MessageSquare, label: "Discussions", id: "discussions" },
    { icon: BarChart2, label: "Progress", id: "progress" },
    { icon: Award, label: "Certificates", id: "certs" },
    { icon: Settings, label: "Settings", id: "settings" },
];

const Sidebar = ({ activePage = "home", onNavigate }) => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const { logout, user } = useAuth();

    const navigate = (id) => {
        onNavigate?.(id);
        setMobileOpen(false);
    };

    const SidebarContent = () => (
        <div className="flex flex-col h-full">

            {/* ── Brand ── */}
            <div className="px-5 py-5 border-b border-slate-200 dark:border-[#2a2d3e]">
                <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/25">
                        <Zap size={16} className="text-white" />
                    </div>
                    <div>
                        <span className="text-slate-900 dark:text-white font-extrabold text-sm tracking-tight">EduVerse</span>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 -mt-0.5">Learning Platform</p>
                    </div>
                </div>
            </div>

            {/* ── Nav items ── */}
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
                {NAV_ITEMS.map(({ icon: Icon, label, id }) => {
                    const isActive = activePage === id;
                    return (
                        <button
                            key={id}
                            onClick={() => navigate(id)}
                            className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                transition-all duration-200 cursor-pointer group
                ${isActive
                                    ? "bg-indigo-50 dark:bg-indigo-600/20 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300"
                                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1e2033] hover:text-slate-900 dark:hover:text-slate-200 border border-transparent"
                                }
              `}
                        >
                            <Icon
                                size={16}
                                className={`shrink-0 transition-colors ${isActive
                                    ? "text-indigo-600 dark:text-indigo-400"
                                    : "text-slate-400 dark:text-slate-500 group-hover:text-indigo-500 dark:group-hover:text-indigo-400"
                                    }`}
                            />
                            {label}
                            {isActive && (
                                <ChevronRight size={14} className="ml-auto text-indigo-500 dark:text-indigo-400 opacity-60" />
                            )}
                        </button>
                    );
                })}
            </nav>

            {/* ── Course progress card ── */}
            <div className="mx-3 mb-3 p-3.5 bg-indigo-50 dark:bg-indigo-600/10 border border-indigo-200 dark:border-indigo-500/20 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Module 3</span>
                    <span className="text-xs text-indigo-600 dark:text-indigo-400 font-bold">68%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-200 dark:bg-[#1e2033] rounded-full overflow-hidden">
                    <div className="h-full w-[68%] bg-gradient-to-r from-indigo-600 to-violet-500 rounded-full" />
                </div>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1.5">17 / 25 lessons completed</p>
            </div>

            {/* ── User profile + Theme Toggle ── */}
            <div className="px-3 py-3 border-t border-slate-200 dark:border-[#2a2d3e] flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
                    {user?.avatar ?? "ME"}
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">{user?.name ?? "Guest"}</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate">+91 {user?.mobile}</p>
                </div>
                {/* Theme toggle lives here — persistent on every page */}
                <ThemeToggle />
                <button
                    onClick={logout}
                    className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 transition-colors duration-200 cursor-pointer"
                    title="Sign Out"
                    aria-label="Sign Out"
                >
                    <LogOut size={14} />
                </button>
            </div>
        </div>
    );

    return (
        <>
            {/* ── Mobile hamburger ── */}
            <button
                className="fixed top-4 left-4 z-50 lg:hidden w-9 h-9 flex items-center justify-center rounded-xl bg-white dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer shadow-lg"
                onClick={() => setMobileOpen((p) => !p)}
            >
                {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>

            {/* ── Mobile overlay ── */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/60 z-30 lg:hidden backdrop-blur-sm"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* ── Sidebar panel ── */}
            <aside
                className={`
          fixed top-0 left-0 h-full z-40 w-60
          bg-white dark:bg-[#13151f]
          border-r border-slate-200 dark:border-[#2a2d3e]
          transition-transform duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static lg:block
        `}
            >
                <SidebarContent />
            </aside>
        </>
    );
};

export default Sidebar;
