/**
 * ParticipantPanel – Light & Dark theme aware.
 */

import React from "react";
import { Hand, NotebookPen, TrendingUp, MessageCircle, HelpCircle, Users } from "lucide-react";

const PARTICIPANTS = [
    { initials: "AM", name: "Mr. Arjun Mehta", role: "Mentor", color: "bg-indigo-600", status: "online" },
    { initials: "PS", name: "Priya Sharma", role: "Student", color: "bg-violet-600", status: "online" },
    { initials: "RV", name: "Rohan Verma", role: "Student", color: "bg-violet-600", status: "online" },
    { initials: "AI", name: "Ananya Iyer", role: "Student", color: "bg-violet-600", status: "online" },
    { initials: "KP", name: "Karan Patel", role: "Student", color: "bg-violet-600", status: "online" },
    { initials: "ME", name: "Anand Kumar", role: "You", color: "bg-emerald-600", status: "online" },
    { initials: "SN", name: "Sneha Nair", role: "Student", color: "bg-violet-600", status: "idle" },
    { initials: "DM", name: "Dev Mishra", role: "Student", color: "bg-violet-600", status: "idle" },
];

const STATS = [
    { icon: MessageCircle, label: "Messages", value: "10", color: "text-indigo-500 dark:text-indigo-400" },
    { icon: HelpCircle, label: "Questions", value: "4", color: "text-amber-500 dark:text-amber-400" },
    { icon: TrendingUp, label: "Active Now", value: "24", color: "text-emerald-500 dark:text-emerald-400" },
];

const STATUS_DOT = {
    online: "bg-emerald-400",
    idle: "bg-amber-400",
    away: "bg-slate-400",
};

const ParticipantPanel = () => {
    return (
        <aside className="hidden xl:flex flex-col w-64 bg-white dark:bg-[#13151f] border-l border-slate-200 dark:border-[#2a2d3e] overflow-y-auto">

            {/* ── Header ── */}
            <div className="px-4 py-4 border-b border-slate-200 dark:border-[#2a2d3e]">
                <div className="flex items-center gap-2">
                    <Users size={14} className="text-indigo-500 dark:text-indigo-400" />
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">Participants</span>
                    <span className="ml-auto bg-indigo-100 dark:bg-indigo-600/20 border border-indigo-200 dark:border-indigo-500/30 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {PARTICIPANTS.length}
                    </span>
                </div>
            </div>

            {/* ── Stats ── */}
            <div className="px-4 py-3 grid grid-cols-3 gap-2">
                {STATS.map(({ icon: Icon, label, value, color }) => (
                    <div key={label} className="bg-slate-100 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] rounded-xl p-2 text-center">
                        <Icon size={13} className={`mx-auto mb-1 ${color}`} />
                        <p className={`text-sm font-bold ${color}`}>{value}</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-tight">{label}</p>
                    </div>
                ))}
            </div>

            {/* ── Participant list ── */}
            <div className="flex-1 px-3 py-1 space-y-0.5 overflow-y-auto">
                {PARTICIPANTS.map(({ initials, name, role, color, status }) => (
                    <div
                        key={name}
                        className="flex items-center gap-2.5 px-2 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1e2033] transition-colors duration-150 cursor-default group"
                    >
                        {/* Avatar + status dot */}
                        <div className="relative shrink-0">
                            <div className={`w-7 h-7 rounded-full ${color} flex items-center justify-center text-[10px] font-bold text-white`}>
                                {initials}
                            </div>
                            <span
                                className={`absolute bottom-0 right-0 w-2 h-2 rounded-full border border-white dark:border-[#13151f] ${STATUS_DOT[status] ?? "bg-slate-400"}`}
                            />
                        </div>
                        {/* Info */}
                        <div className="min-w-0">
                            <p className="text-xs font-medium text-slate-700 dark:text-slate-300 truncate">{name}</p>
                            <p className="text-[10px] text-slate-400 dark:text-slate-500">{role}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* ── Quick actions ── */}
            <div className="px-3 pb-4 pt-2 border-t border-slate-200 dark:border-[#2a2d3e] space-y-2 mt-1">
                <button className="w-full flex items-center justify-center gap-2 py-2 bg-amber-50 dark:bg-amber-500/10 hover:bg-amber-100 dark:hover:bg-amber-500/20 border border-amber-200 dark:border-amber-500/25 hover:border-amber-300 dark:hover:border-amber-500/40 text-amber-600 dark:text-amber-400 text-xs font-semibold rounded-xl transition-all duration-200 cursor-pointer">
                    <Hand size={13} />
                    Raise Hand
                </button>
                <button className="w-full flex items-center justify-center gap-2 py-2 bg-slate-100 dark:bg-[#1e2033] hover:bg-indigo-50 dark:hover:bg-indigo-600/10 border border-slate-200 dark:border-[#2a2d3e] hover:border-indigo-200 dark:hover:border-indigo-500/30 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-300 text-xs font-semibold rounded-xl transition-all duration-200 cursor-pointer">
                    <NotebookPen size={13} />
                    Take Notes
                </button>
            </div>
        </aside>
    );
};

export default ParticipantPanel;
