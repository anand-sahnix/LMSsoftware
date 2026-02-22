/**
 * StatsCard – Light & Dark theme aware.
 * Color token map updated: dark opacity values kept as dark:,
 * light equivalents use standard Tailwind named colors.
 */

import React from "react";
import { TrendingUp } from "lucide-react";

const COLOR = {
    indigo: {
        bg: "bg-indigo-50     dark:bg-indigo-600/15",
        border: "border-indigo-200 dark:border-indigo-500/25",
        text: "text-indigo-600  dark:text-indigo-400",
        badge: "bg-indigo-100    dark:bg-indigo-600/20",
    },
    emerald: {
        bg: "bg-emerald-50     dark:bg-emerald-600/15",
        border: "border-emerald-200 dark:border-emerald-500/25",
        text: "text-emerald-600  dark:text-emerald-400",
        badge: "bg-emerald-100    dark:bg-emerald-600/20",
    },
    amber: {
        bg: "bg-amber-50    dark:bg-amber-500/15",
        border: "border-amber-200 dark:border-amber-400/25",
        text: "text-amber-600 dark:text-amber-400",
        badge: "bg-amber-100   dark:bg-amber-500/15",
    },
    violet: {
        bg: "bg-violet-50     dark:bg-violet-600/15",
        border: "border-violet-200 dark:border-violet-500/25",
        text: "text-violet-600  dark:text-violet-400",
        badge: "bg-violet-100    dark:bg-violet-600/20",
    },
    rose: {
        bg: "bg-rose-50     dark:bg-rose-600/15",
        border: "border-rose-200 dark:border-rose-500/25",
        text: "text-rose-600  dark:text-rose-400",
        badge: "bg-rose-100    dark:bg-rose-600/20",
    },
    cyan: {
        bg: "bg-cyan-50     dark:bg-cyan-600/15",
        border: "border-cyan-200 dark:border-cyan-500/25",
        text: "text-cyan-600  dark:text-cyan-400",
        badge: "bg-cyan-100    dark:bg-cyan-600/20",
    },
};

const StatsCard = ({ stat }) => {
    const { label, value, subtext, icon, color, trend } = stat;
    const c = COLOR[color] ?? COLOR.indigo;

    return (
        <div
            className={`
        flex flex-col gap-3 p-4 rounded-2xl border
        bg-white dark:bg-[#13151f]
        ${c.border}
        hover:scale-[1.02] hover:shadow-lg hover:shadow-black/10 dark:hover:shadow-black/30
        transition-all duration-250 cursor-default animate-fade-in-up
      `}
        >
            {/* Icon + trend row */}
            <div className="flex items-start justify-between">
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center text-xl ${c.bg} ${c.border}`}>
                    {icon}
                </div>
                {trend === "up" && (
                    <span className={`flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${c.text} ${c.badge} ${c.border}`}>
                        <TrendingUp size={10} />
                        UP
                    </span>
                )}
            </div>

            {/* Value + label */}
            <div>
                <p className={`text-3xl font-extrabold leading-none ${c.text}`}>{value}</p>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-1">{label}</p>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">{subtext}</p>
            </div>
        </div>
    );
};

export default StatsCard;
