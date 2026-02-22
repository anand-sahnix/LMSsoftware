/**
 * CourseDetailPage.jsx
 * ─────────────────────
 * Full course detail view with:
 *   • Hero header (icon, title, description, instructor, progress, CTA)
 *   • 4-card stats row (modules / lessons / duration / certificate)
 *   • Collapsible module accordion with lesson status icons
 *   • Right sidebar: instructor card, progress summary, announcements
 *
 * Props:
 *   courseId  – number: which course to show
 *   onBack()  – navigates back to My Courses
 */

import React, { useState, useMemo } from "react";
import {
    ArrowLeft, PlayCircle, CheckCircle2, Lock, BookOpen,
    Video, HelpCircle, Code2, FileText, ChevronDown,
    Award, Clock, Layers, GraduationCap, Star, Users,
    ArrowRight, Megaphone, BarChart3, Zap,
} from "lucide-react";
import { getCourseDetail } from "../data/courseDetailData";

/* ── Color palette (mirrors CourseCard) ── */
const COLOR = {
    indigo: { bg: "bg-indigo-50 dark:bg-indigo-600/15", text: "text-indigo-600 dark:text-indigo-400", border: "border-indigo-200 dark:border-indigo-500/30", bar: "from-indigo-600 to-violet-500", hero: "from-indigo-50 dark:from-indigo-900/20" },
    violet: { bg: "bg-violet-50 dark:bg-violet-600/15", text: "text-violet-600 dark:text-violet-400", border: "border-violet-200 dark:border-violet-500/30", bar: "from-violet-600 to-fuchsia-500", hero: "from-violet-50 dark:from-violet-900/20" },
    amber: { bg: "bg-amber-50  dark:bg-amber-500/15", text: "text-amber-600  dark:text-amber-400", border: "border-amber-200  dark:border-amber-400/30", bar: "from-amber-500  to-orange-400", hero: "from-amber-50  dark:from-amber-900/20" },
    emerald: { bg: "bg-emerald-50 dark:bg-emerald-600/15", text: "text-emerald-600 dark:text-emerald-400", border: "border-emerald-200 dark:border-emerald-500/30", bar: "from-emerald-500 to-teal-400", hero: "from-emerald-50 dark:from-emerald-900/20" },
    rose: { bg: "bg-rose-50   dark:bg-rose-600/15", text: "text-rose-600   dark:text-rose-400", border: "border-rose-200   dark:border-rose-500/30", bar: "from-rose-500   to-pink-400", hero: "from-rose-50   dark:from-rose-900/20" },
    cyan: { bg: "bg-cyan-50   dark:bg-cyan-600/15", text: "text-cyan-600   dark:text-cyan-400", border: "border-cyan-200   dark:border-cyan-500/30", bar: "from-cyan-500   to-sky-400", hero: "from-cyan-50   dark:from-cyan-900/20" },
};

/* ── Lesson type icons ── */
const TYPE_ICON = { video: Video, quiz: HelpCircle, exercise: Code2, reading: FileText };
const LEVEL_COLOR = {
    Beginner: "bg-emerald-50 dark:bg-emerald-600/15 border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400",
    Intermediate: "bg-amber-50  dark:bg-amber-500/15  border-amber-200  dark:border-amber-400/30  text-amber-600  dark:text-amber-400",
    Advanced: "bg-rose-50   dark:bg-rose-600/15   border-rose-200   dark:border-rose-500/30   text-rose-600   dark:text-rose-400",
};

/* ═══════════════════════════════════════
   Sub-components
═══════════════════════════════════════ */

/* ── Single lesson row ── */
const LessonItem = ({ lesson, index, onClick }) => {
    const TypeIcon = TYPE_ICON[lesson.type] ?? Video;
    const isCurrent = lesson.status === "current";
    const isCompleted = lesson.status === "completed";
    const isLocked = lesson.status === "locked";
    const isAvailable = lesson.status === "available";

    return (
        <div
            onClick={!isLocked ? onClick : undefined}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-colors duration-150 group
        ${isCurrent ? "bg-indigo-50 dark:bg-indigo-600/10 border border-indigo-200 dark:border-indigo-500/25" : ""}
        ${isCompleted ? "hover:bg-slate-50 dark:hover:bg-[#1a1d2e]" : ""}
        ${isAvailable ? "hover:bg-slate-50 dark:hover:bg-[#1a1d2e] cursor-pointer" : ""}
        ${isLocked ? "opacity-50" : "cursor-pointer"}
      `}
        >
            {/* Status icon */}
            <div className="shrink-0 w-6 h-6 flex items-center justify-center">
                {isCompleted && <CheckCircle2 size={16} className="text-emerald-500 dark:text-emerald-400" />}
                {isCurrent && <PlayCircle size={16} className="text-indigo-600 dark:text-indigo-400 animate-pulse" />}
                {isAvailable && <PlayCircle size={16} className="text-slate-400 dark:text-slate-500" />}
                {isLocked && <Lock size={14} className="text-slate-300 dark:text-slate-600" />}
            </div>

            {/* Title */}
            <div className="flex-1 min-w-0">
                <p className={`text-xs font-medium truncate ${isCurrent ? "text-indigo-700 dark:text-indigo-300 font-semibold" : isLocked ? "text-slate-400 dark:text-slate-600" : "text-slate-700 dark:text-slate-300"}`}>
                    {isCurrent && <span className="inline-block bg-indigo-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full mr-1.5 align-middle">NOW</span>}
                    {lesson.title}
                </p>
            </div>

            {/* Type + duration */}
            <div className="flex items-center gap-2 shrink-0">
                <TypeIcon size={11} className="text-slate-400 dark:text-slate-500" />
                <span className="text-[10px] text-slate-400 dark:text-slate-500 tabular-nums">{lesson.duration}</span>
            </div>
        </div>
    );
};

/* ── One expandable module card ── */
const ModuleCard = ({ module, isOpen, onToggle, onPlayLesson }) => {
    const pct = module.lessonsCount > 0
        ? Math.round((module.completedCount / module.lessonsCount) * 100)
        : 0;

    return (
        <div className={`rounded-2xl border overflow-hidden transition-all duration-200 ${module.isInProgress
            ? "border-indigo-200 dark:border-indigo-500/30 bg-white dark:bg-[#13151f]"
            : "border-slate-200 dark:border-[#2a2d3e] bg-white dark:bg-[#13151f]"
            }`}>
            {/* Header — always visible */}
            <button
                onClick={onToggle}
                className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-slate-50 dark:hover:bg-[#1a1d2e] transition-colors duration-150 cursor-pointer"
            >
                {/* Module number */}
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold shrink-0 ${module.isCompleted ? "bg-emerald-100 dark:bg-emerald-600/20 text-emerald-600 dark:text-emerald-400" :
                    module.isInProgress ? "bg-indigo-100  dark:bg-indigo-600/20  text-indigo-600  dark:text-indigo-400" :
                        "bg-slate-100   dark:bg-[#1e2033]       text-slate-400   dark:text-slate-500"
                    }`}>
                    {module.isCompleted ? <CheckCircle2 size={13} /> : module.id}
                </div>

                {/* Title + meta */}
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">{module.title}</p>
                    <div className="flex items-center gap-3 mt-0.5">
                        <span className="text-[11px] text-slate-400 dark:text-slate-500">{module.lessonsCount} lessons</span>
                        {module.isCompleted && <span className="text-[10px] font-semibold text-emerald-500 dark:text-emerald-400">✓ Completed</span>}
                        {module.isInProgress && <span className="text-[10px] font-semibold text-indigo-500 dark:text-indigo-400">{pct}% done</span>}
                    </div>
                </div>

                {/* Mini progress bar */}
                {pct > 0 && pct < 100 && (
                    <div className="hidden sm:block w-20 h-1.5 bg-slate-100 dark:bg-[#1e2033] rounded-full overflow-hidden shrink-0">
                        <div className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                )}

                <ChevronDown size={15} className={`text-slate-400 dark:text-slate-500 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Collapsible lesson list — max-height animation */}
            <div
                className="overflow-hidden transition-all duration-300 ease-in-out"
                style={{ maxHeight: isOpen ? `${module.lessons.length * 58}px` : "0px" }}
            >
                <div className="border-t border-slate-100 dark:border-[#1e2033] px-2 py-2 space-y-0.5">
                    {module.lessons.map((lesson, i) => (
                        <LessonItem key={lesson.id} lesson={lesson} index={i} onClick={() => onPlayLesson?.(lesson.id)} />
                    ))}
                </div>
            </div>
        </div>
    );
};

/* ── Instructor card (right sidebar) ── */
const InstructorCard = ({ instructor }) => (
    <div className="bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] rounded-2xl p-5 space-y-4">
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Your Instructor</p>
        <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center text-sm font-bold text-white shrink-0 shadow-md shadow-indigo-600/20">
                {instructor.initials}
            </div>
            <div className="min-w-0">
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{instructor.name}</p>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 truncate">{instructor.title}</p>
            </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
            {[
                { icon: Star, label: "Rating", value: instructor.rating },
                { icon: Users, label: "Students", value: `${(instructor.students / 1000).toFixed(1)}K` },
                { icon: BookOpen, label: "Courses", value: instructor.courses },
            ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-slate-50 dark:bg-[#1e2033] rounded-xl p-2.5 text-center border border-slate-100 dark:border-[#2a2d3e]">
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{value}</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500">{label}</p>
                </div>
            ))}
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{instructor.bio}</p>
    </div>
);

/* ── Progress summary card ── */
const ProgressCard = ({ course }) => {
    const pct = course.progress;
    const circumference = 2 * Math.PI * 28;
    const offset = circumference * (1 - pct / 100);
    return (
        <div className="bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] rounded-2xl p-5">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">Your Progress</p>
            <div className="flex items-center gap-4">
                {/* Circular progress */}
                <svg width="72" height="72" viewBox="0 0 72 72" className="shrink-0 -rotate-90">
                    <circle cx="36" cy="36" r="28" fill="none" stroke="currentColor" strokeWidth="6" className="text-slate-100 dark:text-[#1e2033]" />
                    <circle
                        cx="36" cy="36" r="28" fill="none" strokeWidth="6"
                        stroke="url(#grad)" strokeLinecap="round"
                        strokeDasharray={circumference} strokeDashoffset={offset}
                        className="transition-all duration-700"
                    />
                    <defs>
                        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#6366f1" />
                            <stop offset="100%" stopColor="#8b5cf6" />
                        </linearGradient>
                    </defs>
                </svg>
                <div className="text-center -ml-2 mr-2">
                    <p className="text-xl font-extrabold text-slate-900 dark:text-white tabular-nums">{pct}%</p>
                </div>
                <div className="space-y-2 flex-1">
                    <div>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500">Lessons done</p>
                        <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{course.doneLessons} / {course.totalLessons}</p>
                    </div>
                    <div>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500">Modules done</p>
                        <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                            {course.modules.filter(m => m.isCompleted).length} / {course.modules.length}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

/* ── Announcements card ── */
const AnnouncementsCard = ({ items }) => (
    <div className="bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] rounded-2xl p-5 space-y-3">
        <div className="flex items-center gap-2">
            <Megaphone size={14} className="text-indigo-500 dark:text-indigo-400" />
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Announcements</p>
        </div>
        {items.map((a) => (
            <div key={a.id} className="bg-slate-50 dark:bg-[#1e2033] border border-slate-100 dark:border-[#2a2d3e] rounded-xl p-3 space-y-1">
                <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{a.title}</p>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500">{a.date}</span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">{a.body}</p>
            </div>
        ))}
    </div>
);

/* ═══════════════════════════════════════
   Main Page
═══════════════════════════════════════ */
const CourseDetailPage = ({ courseId, onBack, onPlayLesson }) => {
    const course = useMemo(() => getCourseDetail(courseId), [courseId]);

    /* Auto-open the in-progress module (or module 1 for completed/not-started) */
    const defaultOpen = useMemo(() => {
        if (!course) return new Set();
        const ip = course.modules.find((m) => m.isInProgress);
        return new Set([ip ? ip.id : 1]);
    }, [course]);

    const [openModules, setOpenModules] = useState(defaultOpen);

    if (!course) {
        return (
            <div className="flex-1 flex items-center justify-center bg-slate-50 dark:bg-[#0f1117]">
                <div className="text-center space-y-3">
                    <p className="text-4xl">🔍</p>
                    <p className="text-slate-600 dark:text-slate-300 font-semibold">Course not found</p>
                    <button onClick={onBack} className="text-indigo-600 dark:text-indigo-400 text-sm hover:underline cursor-pointer">← Back to My Courses</button>
                </div>
            </div>
        );
    }

    const c = COLOR[course.color] ?? COLOR.indigo;
    const toggleModule = (id) =>
        setOpenModules((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

    const ctaLabel = course.status === "completed" ? "Review Course" : course.status === "not-started" ? "Start Course" : "Continue Learning";
    const totalMins = course.modules.reduce((s, m) => s + m.lessonsCount * 12, 0);
    const durationStr = `${Math.floor(totalMins / 60)}h ${totalMins % 60}m`;

    return (
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-50 dark:bg-[#0f1117]">

            {/* ── Top nav bar ── */}
            <div className="px-6 py-3 flex items-center gap-3 bg-white dark:bg-[#13151f] border-b border-slate-200 dark:border-[#2a2d3e] shrink-0">
                <button
                    onClick={onBack}
                    className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer group"
                >
                    <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform" />
                    My Courses
                </button>
                <span className="text-slate-300 dark:text-slate-600">/</span>
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300 truncate">{course.title}</span>
            </div>

            {/* ── Scrollable content ── */}
            <main className="flex-1 overflow-y-auto px-5 sm:px-6 py-6 space-y-5">

                {/* ── Hero card ── */}
                <div className={`relative overflow-hidden bg-gradient-to-br ${c.hero} to-white dark:to-[#13151f] border ${c.border} rounded-2xl p-6 sm:p-8`}>
                    <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                        {/* Icon */}
                        <div className={`w-16 h-16 rounded-2xl border flex items-center justify-center text-4xl shadow-sm shrink-0 ${c.bg} ${c.border}`}>
                            {course.emoji}
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0 space-y-3">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${LEVEL_COLOR[course.level] ?? LEVEL_COLOR.Beginner}`}>{course.level}</span>
                                {course.certificate && (
                                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full border bg-violet-50 dark:bg-violet-600/15 border-violet-200 dark:border-violet-500/30 text-violet-600 dark:text-violet-400 flex items-center gap-1">
                                        <Award size={9} /> Certificate
                                    </span>
                                )}
                            </div>

                            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">{course.title}</h1>
                            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl">{course.description}</p>

                            {/* Instructor row */}
                            <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center text-[9px] font-bold text-white">{course.instructor.initials}</div>
                                <span className="text-xs text-slate-500 dark:text-slate-400">{course.instructor.name}</span>
                                <span className="text-slate-300 dark:text-slate-600">·</span>
                                <Star size={11} className="text-amber-400 fill-amber-400" />
                                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{course.instructor.rating}</span>
                                <span className="text-slate-300 dark:text-slate-600">·</span>
                                <span className="text-xs text-slate-400 dark:text-slate-500">{course.instructor.students?.toLocaleString()} students</span>
                            </div>

                            {/* Progress */}
                            <div className="max-w-sm space-y-1.5">
                                <div className="flex items-center justify-between text-xs">
                                    <span className="text-slate-500 dark:text-slate-400">{course.doneLessons} / {course.totalLessons} lessons</span>
                                    <span className={`font-bold ${c.text}`}>{course.progress}%</span>
                                </div>
                                <div className="h-2 bg-white/60 dark:bg-[#1e2033] rounded-full overflow-hidden border border-slate-200 dark:border-[#2a2d3e]">
                                    <div className={`h-full bg-gradient-to-r ${c.bar} rounded-full transition-all duration-700`} style={{ width: `${course.progress}%` }} />
                                </div>
                            </div>

                            {/* CTA */}
                            <button className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg transition-all duration-200 cursor-pointer active:scale-[.98] ${course.status === "completed"
                                ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/25"
                                : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/25"
                                }`}>
                                <Zap size={14} />
                                {ctaLabel}
                                <ArrowRight size={14} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* ── Stats row ── */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                        { icon: Layers, label: "Modules", value: course.modules.length, color: "text-indigo-600 dark:text-indigo-400" },
                        { icon: BookOpen, label: "Lessons", value: course.totalLessons, color: "text-violet-600 dark:text-violet-400" },
                        { icon: Clock, label: "Duration", value: durationStr, color: "text-amber-600  dark:text-amber-400" },
                        { icon: Award, label: "Certificate", value: course.certificate ? "Included" : "No cert", color: course.certificate ? "text-emerald-600 dark:text-emerald-400" : "text-slate-400 dark:text-slate-500" },
                    ].map(({ icon: Icon, label, value, color }) => (
                        <div key={label} className="bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] rounded-xl p-4 flex items-center gap-3">
                            <Icon size={18} className={`${color} shrink-0`} />
                            <div>
                                <p className={`text-sm font-bold ${color}`}>{value}</p>
                                <p className="text-[11px] text-slate-400 dark:text-slate-500">{label}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── 2-col layout: modules + sidebar ── */}
                <div className="flex flex-col xl:flex-row gap-5 items-start">

                    {/* Left: Module accordion */}
                    <div className="flex-1 min-w-0 space-y-3">
                        <h2 className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                            <BarChart3 size={14} className="text-indigo-500 dark:text-indigo-400" />
                            Course Curriculum
                        </h2>
                        {course.modules.map((mod) => (
                            <ModuleCard
                                key={mod.id}
                                module={mod}
                                isOpen={openModules.has(mod.id)}
                                onToggle={() => toggleModule(mod.id)}
                                onPlayLesson={onPlayLesson}
                            />
                        ))}
                    </div>

                    {/* Right: Sidebar */}
                    <div className="xl:w-72 shrink-0 space-y-4 w-full">
                        <InstructorCard instructor={course.instructor} />
                        <ProgressCard course={course} />
                        <AnnouncementsCard items={course.announcements} />
                    </div>
                </div>

                <div className="h-6" />
            </main>
        </div>
    );
};

export default CourseDetailPage;
