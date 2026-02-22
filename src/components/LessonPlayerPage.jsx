/**
 * LessonPlayerPage.jsx
 * ──────────────────────
 * Distraction-free lesson player with:
 *   • Simulated video player (16:9, play/pause/seek/volume/fullscreen)
 *   • Lesson navigation sidebar (alle modules + lessons, click to jump)
 *   • Four tabs below video: Overview / Notes / Resources / Discussion
 *   • Lesson actions bar: Prev | Mark Complete | Next
 *
 * Props:
 *   courseId            – number
 *   lessonId            – number (lesson.id from courseDetailData)
 *   onBack()            – go back to CourseDetailPage
 *   onNavigateLesson(id)– switch to a different lesson in same course
 */

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import {
    ArrowLeft, Play, Pause, Volume2, VolumeX, Maximize2, Minimize2,
    CheckCircle2, Lock, PlayCircle, ChevronDown, ChevronRight,
    Video, HelpCircle, Code2, FileText, Download, ExternalLink,
    BookOpen, StickyNote, MessageSquare, CheckCheck,
    ArrowRight, Layers, AlarmClock,
} from "lucide-react";
import { getCourseDetail } from "../data/courseDetailData";

/* ── Lesson type icons & labels ── */
const TYPE_CFG = {
    video: { icon: Video, label: "Video" },
    quiz: { icon: HelpCircle, label: "Quiz" },
    exercise: { icon: Code2, label: "Exercise" },
    reading: { icon: FileText, label: "Reading" },
};

/* ── Static resources per lesson type ── */
const RESOURCES = {
    video: [
        { icon: FileText, title: "Lesson Slides", desc: "PDF notes from this video", tag: "PDF" },
        { icon: Code2, title: "Source Code", desc: "Code written in this lesson", tag: "ZIP" },
        { icon: ExternalLink, title: "MDN Reference", desc: "Official docs for this topic", tag: "Link" },
        { icon: Download, title: "Quick Cheat Sheet", desc: "One-page summary PDF", tag: "PDF" },
    ],
    quiz: [
        { icon: FileText, title: "Question Bank", desc: "Extra practice questions", tag: "PDF" },
        { icon: FileText, title: "Study Guide", desc: "Key concepts to memorise", tag: "PDF" },
        { icon: ExternalLink, title: "Practice Platform", desc: "Attempt more problems online", tag: "Link" },
    ],
    exercise: [
        { icon: Code2, title: "Starter Template", desc: "Boilerplate to build upon", tag: "ZIP" },
        { icon: Code2, title: "Solution File", desc: "Reference answer (try first!)", tag: "ZIP" },
        { icon: FileText, title: "Hints & Tips", desc: "Gentle nudges if you're stuck", tag: "PDF" },
        { icon: ExternalLink, title: "Code Sandbox", desc: "Run & experiment in browser", tag: "Link" },
    ],
    reading: [
        { icon: ExternalLink, title: "Full Article", desc: "Original source article", tag: "Link" },
        { icon: FileText, title: "Summary Notes", desc: "Condensed key points", tag: "PDF" },
        { icon: ExternalLink, title: "Further Reading", desc: "Deep-dive resources", tag: "Link" },
    ],
};

/* ── Format seconds → mm:ss ── */
const fmt = (s) =>
    `${Math.floor(s / 60).toString().padStart(2, "0")}:${Math.floor(s % 60).toString().padStart(2, "0")}`;

/* ═══════════════════════════════════════════════
   1. VideoPlayer
═══════════════════════════════════════════════ */
const VideoPlayer = ({ lesson, course }) => {
    const [playing, setPlaying] = useState(false);
    const [progress, setProgress] = useState(0);   // 0–100
    const [muted, setMuted] = useState(false);
    const [fullscreen, setFullscreen] = useState(false);
    const containerRef = useRef(null);
    const tickRef = useRef(null);

    /* Parse lesson duration to total seconds */
    const [m, s] = (lesson.duration ?? "10:00").split(":").map(Number);
    const totalSecs = m * 60 + s;
    const currentSec = Math.round((progress / 100) * totalSecs);

    /* Tick when playing */
    useEffect(() => {
        if (playing) {
            tickRef.current = setInterval(() => {
                setProgress((p) => {
                    if (p >= 100) { setPlaying(false); return 100; }
                    return p + (100 / totalSecs / 10); // advance per 100 ms
                });
            }, 100);
        } else {
            clearInterval(tickRef.current);
        }
        return () => clearInterval(tickRef.current);
    }, [playing, totalSecs]);

    /* Seek */
    const handleSeek = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setProgress(Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)));
    };

    /* Fullscreen */
    const toggleFullscreen = useCallback(() => {
        if (!document.fullscreenElement) {
            containerRef.current?.requestFullscreen?.();
            setFullscreen(true);
        } else {
            document.exitFullscreen?.();
            setFullscreen(false);
        }
    }, []);

    const TypeIcon = TYPE_CFG[lesson.type]?.icon ?? Video;

    return (
        <div
            ref={containerRef}
            className="relative w-full aspect-video bg-slate-950 group select-none overflow-hidden"
        >
            {/* Background: gradient + emoji */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 gap-3 pointer-events-none">
                <span className="text-8xl opacity-20">{course.emoji}</span>
            </div>

            {/* Lesson type badge (top-left) */}
            <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm text-white/80 text-[11px] font-semibold px-2.5 py-1 rounded-full z-10 pointer-events-none">
                <TypeIcon size={11} />
                {TYPE_CFG[lesson.type]?.label ?? "Lesson"}
            </div>

            {/* Progress pill (top-right) – visible if started */}
            {progress > 0 && (
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white/80 text-[11px] font-bold tabular-nums px-2.5 py-1 rounded-full z-10 pointer-events-none">
                    {Math.round(progress)}%
                </div>
            )}

            {/* Centre play button – visible when paused, fade on hover when playing */}
            <button
                onClick={() => setPlaying((p) => !p)}
                className="absolute inset-0 flex items-center justify-center z-20 cursor-pointer"
                aria-label={playing ? "Pause" : "Play"}
            >
                <div className={`w-16 h-16 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-xl transition-all duration-300 hover:bg-white/25 hover:scale-105 ${playing ? "opacity-0 group-hover:opacity-100" : "opacity-100"}`}>
                    {playing ? <Pause size={22} className="text-white" /> : <Play size={22} className="text-white ml-1" />}
                </div>
            </button>

            {/* Bottom control bar – always visible when paused, fades in on hover when playing */}
            <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 pb-3 pt-10 z-30 transition-opacity duration-300 ${playing ? "opacity-0 group-hover:opacity-100" : "opacity-100"}`}>
                {/* Progress track */}
                <div
                    className="w-full h-1 bg-white/20 rounded-full mb-3 cursor-pointer group/seek"
                    onClick={handleSeek}
                >
                    <div
                        className="h-full bg-indigo-500 rounded-full relative transition-all duration-100 group-hover/seek:bg-indigo-400"
                        style={{ width: `${progress}%` }}
                    >
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3 h-3 rounded-full bg-white shadow-md opacity-0 group-hover/seek:opacity-100 transition-opacity" />
                    </div>
                </div>

                {/* Controls row */}
                <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-3">
                        <button onClick={() => setPlaying((p) => !p)} className="hover:text-indigo-300 transition-colors cursor-pointer">
                            {playing ? <Pause size={16} /> : <Play size={16} />}
                        </button>
                        <span className="text-xs font-mono tabular-nums text-white/70">
                            {fmt(currentSec)} / {lesson.duration}
                        </span>
                        <button onClick={() => setMuted((m) => !m)} className="hover:text-indigo-300 transition-colors cursor-pointer">
                            {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                        </button>
                    </div>
                    <button onClick={toggleFullscreen} className="hover:text-indigo-300 transition-colors cursor-pointer">
                        {fullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                    </button>
                </div>
            </div>

            {/* Completed overlay */}
            {progress >= 100 && (
                <div className="absolute inset-0 bg-emerald-950/60 flex flex-col items-center justify-center gap-3 z-40 pointer-events-none animate-fade-in-up">
                    <CheckCheck size={40} className="text-emerald-400" />
                    <p className="text-white font-semibold text-sm">Lesson complete!</p>
                </div>
            )}
        </div>
    );
};

/* ═══════════════════════════════════════════════
   2. LessonSidebar (course outline nav)
═══════════════════════════════════════════════ */
const LessonSidebar = ({ course, currentLessonId, completedIds, onSelectLesson }) => {
    /* Which modules are open – default: open the one with current lesson */
    const defaultOpen = useMemo(() => {
        const ids = new Set();
        course.modules.forEach((m) => {
            if (m.lessons.some((l) => l.id === currentLessonId)) ids.add(m.id);
        });
        return ids;
    }, [course, currentLessonId]);

    const [openSet, setOpenSet] = useState(defaultOpen);
    const toggle = (id) => setOpenSet((p) => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });

    return (
        <aside className="hidden lg:flex flex-col w-72 xl:w-80 border-l border-slate-200 dark:border-[#2a2d3e] bg-white dark:bg-[#13151f] shrink-0 overflow-hidden">
            {/* Header */}
            <div className="px-4 py-3 border-b border-slate-100 dark:border-[#1e2033] shrink-0">
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-2">
                    <Layers size={12} className="text-indigo-500" />
                    Course Curriculum
                </p>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
                    {course.doneLessons}/{course.totalLessons} lessons completed
                </p>
            </div>

            {/* Scrollable module list */}
            <div className="flex-1 overflow-y-auto px-2 py-2 space-y-1">
                {course.modules.map((mod) => {
                    const isOpen = openSet.has(mod.id);
                    const pct = Math.round((mod.completedCount / mod.lessonsCount) * 100);
                    return (
                        <div key={mod.id}>
                            {/* Module header button */}
                            <button
                                onClick={() => toggle(mod.id)}
                                className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-left hover:bg-slate-50 dark:hover:bg-[#1a1d2e] transition-colors cursor-pointer"
                            >
                                <div className={`w-5 h-5 rounded-md flex items-center justify-center text-[9px] font-bold shrink-0 ${mod.isCompleted ? "bg-emerald-100 dark:bg-emerald-600/20 text-emerald-600 dark:text-emerald-400" : "bg-slate-100 dark:bg-[#1e2033] text-slate-500 dark:text-slate-400"}`}>
                                    {mod.isCompleted ? "✓" : mod.id}
                                </div>
                                <p className="flex-1 text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">{mod.title}</p>
                                <span className="text-[10px] text-slate-400 dark:text-slate-500 tabular-nums shrink-0">{pct}%</span>
                                {isOpen ? <ChevronDown size={12} className="text-slate-400 shrink-0" /> : <ChevronRight size={12} className="text-slate-400 shrink-0" />}
                            </button>

                            {/* Lesson list */}
                            {isOpen && (
                                <div className="pl-2 space-y-0.5 pb-1">
                                    {mod.lessons.map((lesson) => {
                                        const isCurrent = lesson.id === currentLessonId;
                                        const isDone = completedIds.has(lesson.id) || lesson.status === "completed";
                                        const isLocked = lesson.status === "locked" && !completedIds.has(lesson.id);
                                        const TypeIcon = TYPE_CFG[lesson.type]?.icon ?? Video;
                                        return (
                                            <button
                                                key={lesson.id}
                                                onClick={() => !isLocked && onSelectLesson(lesson.id)}
                                                disabled={isLocked}
                                                className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-xl text-left transition-all duration-150 cursor-pointer
                          ${isCurrent ? "bg-indigo-50 dark:bg-indigo-600/15 border border-indigo-200 dark:border-indigo-500/25" : ""}
                          ${!isCurrent && !isLocked ? "hover:bg-slate-50 dark:hover:bg-[#1a1d2e]" : ""}
                          ${isLocked ? "opacity-40 cursor-not-allowed" : ""}
                        `}
                                            >
                                                <div className="w-4 h-4 flex items-center justify-center shrink-0">
                                                    {isDone && <CheckCircle2 size={13} className="text-emerald-500" />}
                                                    {isCurrent && !isDone && <PlayCircle size={13} className="text-indigo-500 animate-pulse" />}
                                                    {!isDone && !isCurrent && isLocked && <Lock size={11} className="text-slate-400 dark:text-slate-600" />}
                                                    {!isDone && !isCurrent && !isLocked && <TypeIcon size={11} className="text-slate-400 dark:text-slate-500" />}
                                                </div>
                                                <p className={`flex-1 text-[11px] truncate ${isCurrent ? "font-semibold text-indigo-700 dark:text-indigo-300" : isDone ? "text-slate-500 dark:text-slate-400" : "font-medium text-slate-600 dark:text-slate-400"}`}>
                                                    {lesson.title}
                                                </p>
                                                <span className="text-[10px] text-slate-400 dark:text-slate-500 tabular-nums shrink-0">{lesson.duration}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </aside>
    );
};

/* ═══════════════════════════════════════════════
   3. Tabs: Overview / Notes / Resources / Discussion
═══════════════════════════════════════════════ */

/* Overview tab */
const TabOverview = ({ lesson, course }) => {
    const verbs = { video: "watch and learn", quiz: "test your knowledge of", exercise: "practise and build", reading: "read and understand" };
    return (
        <div className="space-y-5">
            <div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">About this lesson</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    In this {TYPE_CFG[lesson.type]?.label.toLowerCase() ?? "lesson"}, you will {verbs[lesson.type] ?? "explore"} <strong className="text-slate-700 dark:text-slate-300">"{lesson.title}"</strong> as part of the <em>{course.title}</em> course.
                </p>
            </div>
            <div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-3">What you'll learn</h3>
                <ul className="space-y-2">
                    {[
                        `Understand the core concepts of ${lesson.title}`,
                        "Apply what you've learned with practical examples",
                        "Connect this topic to the wider course curriculum",
                        "Gain confidence to tackle the next lesson",
                    ].map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-500 dark:text-slate-400">
                            <CheckCircle2 size={14} className="text-emerald-500 dark:text-emerald-400 mt-0.5 shrink-0" />
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
            <div className="flex items-center gap-4 pt-1">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                    <AlarmClock size={12} /> {lesson.duration}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                    {React.createElement(TYPE_CFG[lesson.type]?.icon ?? Video, { size: 12 })}
                    {TYPE_CFG[lesson.type]?.label ?? "Lesson"}
                </div>
            </div>
        </div>
    );
};

/* Notes tab */
const TabNotes = ({ courseId, lessonId }) => {
    const storageKey = `lms-notes-${courseId}-${lessonId}`;
    const [text, setText] = useState(() => localStorage.getItem(storageKey) ?? "");
    const [saved, setSaved] = useState(true);
    const timerRef = useRef(null);

    const handleChange = (e) => {
        setText(e.target.value);
        setSaved(false);
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
            localStorage.setItem(storageKey, e.target.value);
            setSaved(true);
        }, 800);
    };

    useEffect(() => () => clearTimeout(timerRef.current), []);

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <p className="text-xs text-slate-500 dark:text-slate-400">Your private notes for this lesson</p>
                <span className={`text-[10px] font-medium transition-colors ${saved ? "text-emerald-500 dark:text-emerald-400" : "text-amber-500 dark:text-amber-400"}`}>
                    {saved ? "✓ Saved" : "Saving…"}
                </span>
            </div>
            <textarea
                value={text}
                onChange={handleChange}
                placeholder="Jot down key points, questions, or ideas from this lesson…"
                className="w-full h-52 resize-none text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] focus:border-indigo-400 dark:focus:border-indigo-500/60 rounded-xl px-4 py-3 outline-none placeholder-slate-400 dark:placeholder-slate-600 leading-relaxed transition-colors"
            />
            <p className="text-[10px] text-slate-400 dark:text-slate-500 text-right">{text.length} characters · auto-saved</p>
        </div>
    );
};

/* Resources tab */
const TabResources = ({ lesson }) => {
    const resources = RESOURCES[lesson.type] ?? RESOURCES.video;
    const tagColor = { PDF: "bg-rose-50 dark:bg-rose-600/15 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-500/30", ZIP: "bg-amber-50 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-400/30", Link: "bg-sky-50 dark:bg-sky-600/15 text-sky-600 dark:text-sky-400 border-sky-200 dark:border-sky-500/30" };
    return (
        <div className="space-y-2">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Supplementary materials for this lesson</p>
            {resources.map(({ icon: Icon, title, desc, tag }, i) => (
                <div key={i} className="flex items-center gap-3 bg-slate-50 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] rounded-xl px-4 py-3 hover:border-slate-300 dark:hover:border-slate-500 transition-colors cursor-pointer group">
                    <div className="w-8 h-8 rounded-lg bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] flex items-center justify-center shrink-0 group-hover:border-indigo-300 dark:group-hover:border-indigo-500/40 transition-colors">
                        <Icon size={14} className="text-indigo-500 dark:text-indigo-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{title}</p>
                        <p className="text-[11px] text-slate-400 dark:text-slate-500">{desc}</p>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${tagColor[tag] ?? tagColor.Link}`}>{tag}</span>
                </div>
            ))}
        </div>
    );
};

/* Discussion tab */
const TabDiscussion = () => (
    <div className="flex flex-col items-center justify-center py-12 gap-4 text-center">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-600/15 border border-indigo-200 dark:border-indigo-500/30 flex items-center justify-center">
            <MessageSquare size={24} className="text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-1">
            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">Course Discussions</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 max-w-xs">Ask questions and discuss this lesson with your peers and the instructor.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition-all duration-200 cursor-pointer">
            <MessageSquare size={12} /> Open Discussions <ArrowRight size={12} />
        </button>
    </div>
);

/* Tabs container */
const TABS = [
    { id: "overview", label: "Overview", icon: BookOpen },
    { id: "notes", label: "Notes", icon: StickyNote },
    { id: "resources", label: "Resources", icon: Download },
    { id: "discussion", label: "Discussion", icon: MessageSquare },
];

const LessonTabs = ({ lesson, course, courseId, lessonId }) => {
    const [active, setActive] = useState("overview");
    return (
        <div className="bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] rounded-2xl overflow-hidden">
            {/* Tab bar */}
            <div className="flex border-b border-slate-100 dark:border-[#1e2033] px-2 pt-2 gap-1">
                {TABS.map(({ id, label, icon: Icon }) => (
                    <button
                        key={id}
                        onClick={() => setActive(id)}
                        className={`flex items-center gap-1.5 px-3 py-2 rounded-t-lg text-xs font-medium transition-all duration-150 cursor-pointer whitespace-nowrap ${active === id ? "bg-slate-50 dark:bg-[#1e2033] border border-b-0 border-slate-200 dark:border-[#2a2d3e] text-indigo-700 dark:text-indigo-300" : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"}`}
                    >
                        <Icon size={11} />{label}
                    </button>
                ))}
            </div>
            {/* Content */}
            <div className="p-5">
                {active === "overview" && <TabOverview lesson={lesson} course={course} />}
                {active === "notes" && <TabNotes courseId={courseId} lessonId={lessonId} />}
                {active === "resources" && <TabResources lesson={lesson} />}
                {active === "discussion" && <TabDiscussion />}
            </div>
        </div>
    );
};

/* ═══════════════════════════════════════════════
   4. Lesson Actions bar
═══════════════════════════════════════════════ */
const LessonActions = ({ prevLesson, nextLesson, isCompleted, onMarkComplete, onPrev, onNext }) => (
    <div className="bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] rounded-2xl px-5 py-4 flex items-center justify-between gap-3 flex-wrap">
        {/* Prev */}
        <button
            onClick={onPrev}
            disabled={!prevLesson}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-[#2a2d3e] text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-500 hover:text-slate-900 dark:hover:text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer"
        >
            <ArrowLeft size={13} />
            {prevLesson ? <span className="max-w-[120px] truncate hidden sm:block">{prevLesson.title}</span> : "Previous"}
        </button>

        {/* Mark complete */}
        <button
            onClick={onMarkComplete}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg transition-all duration-200 cursor-pointer active:scale-[.98] ${isCompleted ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/20" : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/25"}`}
        >
            <CheckCircle2 size={15} />
            {isCompleted ? "Completed ✓" : "Mark as Complete"}
        </button>

        {/* Next */}
        <button
            onClick={onNext}
            disabled={!nextLesson}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-[#2a2d3e] text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-500 hover:text-slate-900 dark:hover:text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer"
        >
            {nextLesson ? <span className="max-w-[120px] truncate hidden sm:block">{nextLesson.title}</span> : "Next"}
            <ArrowRight size={13} />
        </button>
    </div>
);

/* ═══════════════════════════════════════════════
   5. LessonPlayerPage  (main export)
═══════════════════════════════════════════════ */
const LessonPlayerPage = ({ courseId, lessonId, onBack, onNavigateLesson }) => {
    const course = useMemo(() => getCourseDetail(courseId), [courseId]);

    /* Flat lesson list across all modules */
    const allLessons = useMemo(() =>
        course ? course.modules.flatMap((m) => m.lessons) : [],
        [course]);

    /* Current lesson */
    const lesson = useMemo(() =>
        allLessons.find((l) => l.id === lessonId) ?? allLessons[0],
        [allLessons, lessonId]);

    /* Prev / Next */
    const currentIndex = allLessons.findIndex((l) => l.id === lesson?.id);
    const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
    const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

    /* Locally completed lessons (starts from course data) */
    const [completedIds, setCompletedIds] = useState(() => {
        if (!course) return new Set();
        const ids = new Set();
        course.modules.forEach((m) => m.lessons.forEach((l) => {
            if (l.status === "completed") ids.add(l.id);
        }));
        return ids;
    });

    const isCompleted = lesson ? completedIds.has(lesson.id) : false;

    const handleMarkComplete = useCallback(() => {
        if (!lesson) return;
        setCompletedIds((prev) => new Set([...prev, lesson.id]));
        /* Auto-advance to next lesson after brief success flash */
        if (nextLesson) {
            setTimeout(() => onNavigateLesson?.(nextLesson.id), 1200);
        }
    }, [lesson, nextLesson, onNavigateLesson]);

    if (!course || !lesson) {
        return (
            <div className="flex-1 flex items-center justify-center bg-slate-50 dark:bg-[#0f1117]">
                <div className="text-center space-y-3">
                    <p className="text-4xl">🔍</p>
                    <p className="text-slate-600 dark:text-slate-300 font-semibold">Lesson not found</p>
                    <button onClick={onBack} className="text-indigo-600 dark:text-indigo-400 text-sm hover:underline cursor-pointer">← Back to Course</button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-50 dark:bg-[#0f1117]">

            {/* ── Top breadcrumb bar ── */}
            <div className="px-5 py-3 flex items-center gap-2 bg-white dark:bg-[#13151f] border-b border-slate-200 dark:border-[#2a2d3e] shrink-0">
                <button
                    onClick={onBack}
                    className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer group"
                >
                    <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform" />
                    {course.title}
                </button>
                <span className="text-slate-300 dark:text-slate-600">/</span>
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300 truncate">{lesson.title}</span>
                {/* Progress pill */}
                <div className="ml-auto flex items-center gap-2 shrink-0">
                    <div className="hidden sm:flex items-center gap-2 text-[11px] text-slate-400 dark:text-slate-500">
                        <span>{completedIds.size}/{allLessons.length} done</span>
                        <div className="w-20 h-1.5 bg-slate-100 dark:bg-[#1e2033] rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-500" style={{ width: `${(completedIds.size / allLessons.length) * 100}%` }} />
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Main layout: [left content] + [right sidebar] ── */}
            <div className="flex-1 flex min-w-0 overflow-hidden">

                {/* Left: video + info + tabs + actions */}
                <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
                    {/* Video player */}
                    <VideoPlayer lesson={lesson} course={course} />

                    {/* Lesson title bar */}
                    <div className="bg-white dark:bg-[#13151f] border-b border-slate-200 dark:border-[#2a2d3e] px-5 py-3 shrink-0">
                        <h1 className="text-base font-bold text-slate-900 dark:text-white">{lesson.title}</h1>
                        <div className="flex items-center gap-3 mt-0.5 text-xs text-slate-400 dark:text-slate-500">
                            <span className="flex items-center gap-1"><AlarmClock size={11} /> {lesson.duration}</span>
                            <span className="flex items-center gap-1">{React.createElement(TYPE_CFG[lesson.type]?.icon ?? Video, { size: 11 })} {TYPE_CFG[lesson.type]?.label}</span>
                            <span>Lesson {currentIndex + 1} of {allLessons.length}</span>
                            {isCompleted && <span className="flex items-center gap-1 text-emerald-500 dark:text-emerald-400 font-semibold"><CheckCircle2 size={11} /> Completed</span>}
                        </div>
                    </div>

                    {/* Scrollable tab + actions area */}
                    <div className="flex-1 px-4 sm:px-5 py-5 space-y-4">
                        <LessonTabs lesson={lesson} course={course} courseId={courseId} lessonId={lessonId} />
                        <LessonActions
                            prevLesson={prevLesson}
                            nextLesson={nextLesson}
                            isCompleted={isCompleted}
                            onMarkComplete={handleMarkComplete}
                            onPrev={() => prevLesson && onNavigateLesson?.(prevLesson.id)}
                            onNext={() => nextLesson && onNavigateLesson?.(nextLesson.id)}
                        />
                        <div className="h-4" />
                    </div>
                </main>

                {/* Right: lesson nav sidebar */}
                <LessonSidebar
                    course={course}
                    currentLessonId={lesson.id}
                    completedIds={completedIds}
                    onSelectLesson={(id) => onNavigateLesson?.(id)}
                />
            </div>
        </div>
    );
};

export default LessonPlayerPage;
