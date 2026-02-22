/**
 * ProgressDashboardPage.jsx
 * ──────────────────────────
 * Full progress analytics dashboard with:
 *   1. Summary strip    – 5 stat cards (overall %, enrolled, lessons, streak, certs)
 *   2. Weekly bar chart – daily lessons/minutes (Recharts BarChart)
 *   3. Monthly trend    – 8-week area chart    (Recharts AreaChart)
 *   4. Course progress  – ranked bars list with resume CTA
 *   5. Streak grid      – 28-day activity heatmap
 *   6. Achievements     – milestones grid
 *
 * Props:
 *   onOpenCourse(courseId) – navigate to Course Detail page
 */

import React, { useState } from "react";
import {
    BarChart, Bar, AreaChart, Area,
    XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";
import {
    TrendingUp, BookOpen, CheckCircle2, Award, Flame,
    GraduationCap, ArrowRight, BarChart2, Calendar,
    Trophy, Lock,
} from "lucide-react";
import {
    overallStats, courseStats, weeklyActivity,
    monthlyTrend, streakGrid, currentStreak, bestStreak, MILESTONES,
} from "../data/progressData";

/* ── Color map (matches CourseCard) ── */
const BAR_COLOR = {
    indigo: "#6366f1",
    violet: "#8b5cf6",
    amber: "#f59e0b",
    emerald: "#10b981",
    rose: "#f43f5e",
    cyan: "#06b6d4",
};

/* ── Custom Recharts Tooltip ── */
const CustomTooltip = ({ active, payload, label, unit = "" }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] rounded-xl px-3 py-2 shadow-xl text-xs">
            <p className="font-semibold text-slate-700 dark:text-slate-300 mb-1">{label}</p>
            {payload.map((p) => (
                <p key={p.name} style={{ color: p.color }} className="font-bold">
                    {p.value}{unit} {p.name}
                </p>
            ))}
        </div>
    );
};

/* ═══════════════════════════════════════════════
   1. Summary Cards Strip
═══════════════════════════════════════════════ */
const SUMMARY_CARDS = [
    {
        key: "overallPct",
        label: "Overall Progress",
        icon: TrendingUp,
        suffix: "%",
        bg: "bg-indigo-50 dark:bg-indigo-600/10",
        border: "border-indigo-200 dark:border-indigo-500/20",
        text: "text-indigo-600 dark:text-indigo-400",
    },
    {
        key: "total",
        label: "Courses Enrolled",
        icon: BookOpen,
        suffix: "",
        bg: "bg-violet-50 dark:bg-violet-600/10",
        border: "border-violet-200 dark:border-violet-500/20",
        text: "text-violet-600 dark:text-violet-400",
    },
    {
        key: "completedLessons",
        label: "Lessons Done",
        icon: CheckCircle2,
        suffix: "",
        bg: "bg-emerald-50 dark:bg-emerald-600/10",
        border: "border-emerald-200 dark:border-emerald-500/20",
        text: "text-emerald-600 dark:text-emerald-400",
    },
    {
        key: "streak",
        label: "Current Streak",
        icon: Flame,
        suffix: "d",
        bg: "bg-amber-50 dark:bg-amber-500/10",
        border: "border-amber-200 dark:border-amber-400/20",
        text: "text-amber-600 dark:text-amber-400",
    },
    {
        key: "certEarned",
        label: "Certificates",
        icon: Award,
        suffix: "",
        bg: "bg-rose-50 dark:bg-rose-600/10",
        border: "border-rose-200 dark:border-rose-500/20",
        text: "text-rose-600 dark:text-rose-400",
    },
];

const SummaryStrip = () => {
    const values = { ...overallStats, streak: currentStreak };
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
            {SUMMARY_CARDS.map(({ key, label, icon: Icon, suffix, bg, border, text }) => (
                <div key={key} className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl border ${bg} ${border} animate-fade-in-up`}>
                    <div className={`w-9 h-9 rounded-xl ${bg} ${border} border flex items-center justify-center shrink-0`}>
                        <Icon size={17} className={text} />
                    </div>
                    <div>
                        <p className={`text-2xl font-extrabold leading-none tabular-nums ${text}`}>
                            {values[key]}{suffix}
                        </p>
                        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">{label}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

/* ═══════════════════════════════════════════════
   2a. Weekly Activity Bar Chart
═══════════════════════════════════════════════ */
const WeeklyChart = () => (
    <div className="bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
            <div>
                <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">Weekly Activity</h2>
                <p className="text-[11px] text-slate-400 dark:text-slate-500">Lessons completed · last 7 days</p>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500">
                <div className="w-2.5 h-2.5 rounded-sm bg-indigo-500" />
                Lessons
            </div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weeklyActivity} barSize={28} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-slate-100 dark:text-[#1e2033]" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "currentColor" }} className="text-slate-400 dark:text-slate-500" axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "currentColor" }} className="text-slate-400 dark:text-slate-500" axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip content={<CustomTooltip unit=" lessons" />} cursor={{ fill: "rgba(99,102,241,0.05)" }} />
                <Bar dataKey="lessons" fill="#6366f1" radius={[6, 6, 0, 0]} name="lessons" />
            </BarChart>
        </ResponsiveContainer>
    </div>
);

/* ═══════════════════════════════════════════════
   2b. Monthly Trend Area Chart
═══════════════════════════════════════════════ */
const MonthlyTrendChart = () => (
    <div className="bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
            <div>
                <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">Learning Trend</h2>
                <p className="text-[11px] text-slate-400 dark:text-slate-500">Lessons per week · last 8 weeks</p>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500">
                <div className="w-2.5 h-2.5 rounded-sm bg-violet-500" />
                Weekly
            </div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={monthlyTrend} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
                <defs>
                    <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-slate-100 dark:text-[#1e2033]" />
                <XAxis dataKey="week" tick={{ fontSize: 10, fill: "currentColor" }} className="text-slate-400 dark:text-slate-500" axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "currentColor" }} className="text-slate-400 dark:text-slate-500" axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip content={<CustomTooltip unit=" lessons" />} cursor={{ stroke: "#8b5cf6", strokeWidth: 1, strokeDasharray: "4 2" }} />
                <Area type="monotone" dataKey="lessons" stroke="#8b5cf6" strokeWidth={2.5} fill="url(#trendGrad)" dot={{ fill: "#8b5cf6", r: 3, strokeWidth: 0 }} activeDot={{ r: 5, fill: "#8b5cf6" }} name="lessons" />
            </AreaChart>
        </ResponsiveContainer>
    </div>
);

/* ═══════════════════════════════════════════════
   3. Course Progress List
═══════════════════════════════════════════════ */
const STATUS_CFG = {
    ongoing: { label: "In Progress", cls: "bg-amber-50 dark:bg-amber-500/15 border-amber-200 dark:border-amber-400/30 text-amber-600 dark:text-amber-400" },
    completed: { label: "Completed", cls: "bg-emerald-50 dark:bg-emerald-600/15 border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400" },
    "not-started": { label: "Not Started", cls: "bg-slate-100  dark:bg-slate-700/30   border-slate-200  dark:border-slate-600/30   text-slate-500  dark:text-slate-400" },
};

const CourseProgressList = ({ onOpenCourse }) => {
    const [showAll, setShowAll] = useState(false);
    const sorted = [...courseStats].sort((a, b) => b.progress - a.progress);
    const visible = showAll ? sorted : sorted.slice(0, 6);

    return (
        <div className="bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] rounded-2xl overflow-hidden">
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-100 dark:border-[#1e2033] flex items-center justify-between">
                <div>
                    <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">Course Progress</h2>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500">{courseStats.length} enrolled · sorted by completion</p>
                </div>
                <GraduationCap size={16} className="text-indigo-500 dark:text-indigo-400" />
            </div>

            {/* Rows */}
            <div className="divide-y divide-slate-50 dark:divide-[#1a1d2e]">
                {visible.map((c) => {
                    const st = STATUS_CFG[c.status] ?? STATUS_CFG["not-started"];
                    const bar = BAR_COLOR[c.color] ?? "#6366f1";
                    return (
                        <div key={c.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50/60 dark:hover:bg-[#1a1d2e] transition-colors">
                            {/* Emoji */}
                            <div className="w-9 h-9 rounded-xl bg-slate-50 dark:bg-[#1e2033] border border-slate-100 dark:border-[#2a2d3e] flex items-center justify-center text-xl shrink-0">
                                {c.emoji}
                            </div>

                            {/* Info */}
                            <div className="flex-1 min-w-0 space-y-1.5">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">{c.title}</p>
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${st.cls}`}>{st.label}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="flex-1 h-1.5 bg-slate-100 dark:bg-[#1e2033] rounded-full overflow-hidden">
                                        <div
                                            className="h-full rounded-full transition-all duration-500"
                                            style={{ width: `${c.progress}%`, backgroundColor: bar }}
                                        />
                                    </div>
                                    <span className="text-[11px] font-bold tabular-nums shrink-0" style={{ color: bar }}>{c.progress}%</span>
                                </div>
                                <p className="text-[10px] text-slate-400 dark:text-slate-500">{c.completedLessons}/{c.totalLessons} lessons</p>
                            </div>

                            {/* CTA */}
                            <button
                                onClick={() => onOpenCourse?.(c.id)}
                                className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-semibold bg-indigo-50 dark:bg-indigo-600/15 border border-indigo-200 dark:border-indigo-500/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-600/25 transition-colors cursor-pointer shrink-0"
                            >
                                {c.status === "completed" ? "Review" : c.status === "not-started" ? "Start" : "Resume"}
                                <ArrowRight size={10} />
                            </button>
                        </div>
                    );
                })}
            </div>

            {/* Show more */}
            {courseStats.length > 6 && (
                <div className="px-5 py-3 border-t border-slate-100 dark:border-[#1e2033]">
                    <button
                        onClick={() => setShowAll((p) => !p)}
                        className="w-full text-center text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 cursor-pointer transition-colors"
                    >
                        {showAll ? "Show less ↑" : `Show all ${courseStats.length} courses ↓`}
                    </button>
                </div>
            )}
        </div>
    );
};

/* ═══════════════════════════════════════════════
   4. Streak Grid (28-day heatmap)
═══════════════════════════════════════════════ */
const StreakCard = () => {
    const weeks = [];
    for (let i = 0; i < streakGrid.length; i += 7) weeks.push(streakGrid.slice(i, i + 7));
    const DAY_LABELS = ["M", "T", "W", "T", "F", "S", "S"];

    return (
        <div className="bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">Study Streak</h2>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500">Last 28 days</p>
                </div>
                <Flame size={16} className="text-amber-500" />
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 gap-3">
                {[
                    { label: "Current", value: `${currentStreak}d`, color: "text-amber-500" },
                    { label: "Best", value: `${bestStreak}d`, color: "text-indigo-500 dark:text-indigo-400" },
                ].map(({ label, value, color }) => (
                    <div key={label} className="bg-slate-50 dark:bg-[#1e2033] border border-slate-100 dark:border-[#2a2d3e] rounded-xl p-3 text-center">
                        <p className={`text-xl font-extrabold tabular-nums ${color}`}>{value}</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500">{label} streak</p>
                    </div>
                ))}
            </div>

            {/* Day labels */}
            <div className="grid grid-cols-7 gap-1.5">
                {DAY_LABELS.map((d, i) => (
                    <div key={i} className="text-center text-[10px] text-slate-400 dark:text-slate-500">{d}</div>
                ))}
            </div>

            {/* Heatmap grid */}
            {weeks.map((week, wi) => (
                <div key={wi} className="grid grid-cols-7 gap-1.5">
                    {week.map((day, di) => (
                        <div
                            key={`${wi}-${di}`}
                            title={`${day.date}: ${day.active ? day.lessons + " lesson(s)" : "No activity"}`}
                            className={`h-7 rounded-md transition-all duration-200 cursor-default ${day.active
                                    ? day.lessons >= 5
                                        ? "bg-indigo-600 dark:bg-indigo-500 shadow-sm shadow-indigo-600/30"
                                        : day.lessons >= 3
                                            ? "bg-indigo-400 dark:bg-indigo-400"
                                            : "bg-indigo-200 dark:bg-indigo-600/40"
                                    : "bg-slate-100 dark:bg-[#1e2033]"
                                }`}
                        />
                    ))}
                </div>
            ))}

            {/* Legend */}
            <div className="flex items-center gap-1.5 justify-end">
                <span className="text-[10px] text-slate-400 dark:text-slate-500">Less</span>
                {["bg-slate-100 dark:bg-[#1e2033]", "bg-indigo-200 dark:bg-indigo-600/40", "bg-indigo-400", "bg-indigo-600"].map((cls, i) => (
                    <div key={i} className={`w-4 h-4 rounded-sm ${cls}`} />
                ))}
                <span className="text-[10px] text-slate-400 dark:text-slate-500">More</span>
            </div>
        </div>
    );
};

/* ═══════════════════════════════════════════════
   5. Achievements Grid
═══════════════════════════════════════════════ */
const AchievementsCard = () => {
    const achieved = MILESTONES.filter((m) => m.achieved);
    const locked = MILESTONES.filter((m) => !m.achieved);

    return (
        <div className="bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">Achievements</h2>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500">{achieved.length}/{MILESTONES.length} unlocked</p>
                </div>
                <Trophy size={16} className="text-amber-500" />
            </div>

            {/* Progress bar */}
            <div className="space-y-1">
                <div className="h-2 bg-slate-100 dark:bg-[#1e2033] rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-700"
                        style={{ width: `${(achieved.length / MILESTONES.length) * 100}%` }}
                    />
                </div>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 text-right">
                    {Math.round((achieved.length / MILESTONES.length) * 100)}% achievements unlocked
                </p>
            </div>

            {/* Achieved */}
            <div className="space-y-1">
                <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Unlocked</p>
                <div className="grid grid-cols-2 gap-2">
                    {achieved.map((m) => (
                        <div key={m.id} className="flex items-center gap-2 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-400/25 rounded-xl px-3 py-2">
                            <span className="text-lg shrink-0">{m.icon}</span>
                            <div className="min-w-0">
                                <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300 truncate">{m.label}</p>
                                <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate">{m.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Locked */}
            {locked.length > 0 && (
                <div className="space-y-1">
                    <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Locked</p>
                    <div className="grid grid-cols-2 gap-2">
                        {locked.map((m) => (
                            <div key={m.id} className="flex items-center gap-2 bg-slate-50 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] rounded-xl px-3 py-2 opacity-60">
                                <Lock size={14} className="text-slate-400 dark:text-slate-500 shrink-0" />
                                <div className="min-w-0">
                                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 truncate">{m.label}</p>
                                    <p className="text-[10px] text-slate-400 dark:text-slate-600 truncate">{m.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

/* ═══════════════════════════════════════════════
   6. Certificate Summary Card
═══════════════════════════════════════════════ */
const CertificateCard = () => {
    const earned = courseStats.filter((c) => c.status === "completed");
    const eligible = courseStats.filter((c) => c.status !== "completed" && c.progress > 0);

    return (
        <div className="bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">Certificates</h2>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500">{earned.length} earned</p>
                </div>
                <Award size={16} className="text-violet-500 dark:text-violet-400" />
            </div>

            {earned.map((c) => (
                <div key={c.id} className="flex items-center gap-3 bg-emerald-50 dark:bg-emerald-600/10 border border-emerald-200 dark:border-emerald-500/20 rounded-xl p-3">
                    <span className="text-2xl shrink-0">{c.emoji}</span>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 truncate">{c.title}</p>
                        <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">✓ Certificate earned</p>
                    </div>
                    <button className="text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 transition-colors cursor-pointer shrink-0">
                        Download
                    </button>
                </div>
            ))}

            {earned.length === 0 && (
                <div className="text-center py-4 text-slate-400 dark:text-slate-500 text-xs">
                    Complete a course to earn your first certificate!
                </div>
            )}
        </div>
    );
};

/* ═══════════════════════════════════════════════
   Main Page
═══════════════════════════════════════════════ */
const ProgressDashboardPage = ({ onOpenCourse }) => {
    const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

    return (
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-50 dark:bg-[#0f1117]">

            {/* ── Header ── */}
            <header className="bg-white dark:bg-[#13151f] border-b border-slate-200 dark:border-[#2a2d3e] px-6 py-4 shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-600/20 border border-indigo-200 dark:border-indigo-500/30 flex items-center justify-center shrink-0">
                        <BarChart2 size={18} className="text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div>
                        <h1 className="text-base font-bold text-slate-900 dark:text-white leading-tight">Progress Dashboard</h1>
                        <p className="text-xs text-slate-400 dark:text-slate-500">{today}</p>
                    </div>
                    {/* Overall pill */}
                    <div className="ml-auto flex items-center gap-2 bg-indigo-50 dark:bg-indigo-600/15 border border-indigo-200 dark:border-indigo-500/25 rounded-xl px-3 py-1.5">
                        <TrendingUp size={13} className="text-indigo-600 dark:text-indigo-400" />
                        <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300">{overallStats.overallPct}% overall</span>
                    </div>
                </div>
            </header>

            {/* ── Scrollable body ── */}
            <main className="flex-1 overflow-y-auto px-5 sm:px-6 py-6 space-y-5">

                {/* 1. Summary strip */}
                <SummaryStrip />

                {/* 2. Charts row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <WeeklyChart />
                    <MonthlyTrendChart />
                </div>

                {/* 3. Course list + right column */}
                <div className="flex flex-col xl:flex-row gap-5 items-start">

                    {/* Course progress list (left, 2/3) */}
                    <div className="flex-1 min-w-0">
                        <CourseProgressList onOpenCourse={onOpenCourse} />
                    </div>

                    {/* Right column: streak + certs + achievements */}
                    <div className="xl:w-80 shrink-0 space-y-5 w-full">
                        <StreakCard />
                        <CertificateCard />
                    </div>
                </div>

                {/* 4. Achievements (full width) */}
                <AchievementsCard />

                <div className="h-6" />
            </main>
        </div>
    );
};

export default ProgressDashboardPage;
