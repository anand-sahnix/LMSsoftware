/**
 * HomePage – Light & Dark theme aware.
 * All hardcoded dark hex values replaced with paired light/dark: classes.
 */

import React, { useState, useEffect, useRef } from "react";
import HomeHeader from "./HomeHeader";
import StatsCard from "./StatsCard";
import ContinueLearningCard from "./ContinueLearningCard";
import CourseCard from "./CourseCard";
import LiveSessionCard from "./LiveSessionCard";
import { continueLearning, courses, liveSessions, stats } from "../data/homeData";
import { BookOpen, Video, LayoutGrid, ChevronRight, Zap } from "lucide-react";
import UpdatesCarousel from "./UpdatesCarousel";

const SectionHeading = ({ icon: Icon, title, actionLabel, onAction, iconColor = "text-indigo-500 dark:text-indigo-400" }) => (
    <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
            <Icon size={15} className={iconColor} />
            <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">{title}</h2>
        </div>
        {actionLabel && (
            <button
                onClick={onAction}
                className="flex items-center gap-1 text-[11px] text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors cursor-pointer"
            >
                {actionLabel}
                <ChevronRight size={12} />
            </button>
        )}
    </div>
);

const HomePage = () => {
    const mainRef = useRef(null);
    const [courseFilter, setCourseFilter] = useState("all");
    const [scrolled, setScrolled] = useState(false);
    const [dismissed, setDismissed] = useState(
        () => localStorage.getItem("lms-updates-dismissed") === "1"
    );

    /* Detect prefers-reduced-motion once on mount */
    const reducedMotion = useRef(
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
    ).current;

    /* Scroll listener on <main> — not window */
    useEffect(() => {
        const el = mainRef.current;
        if (!el) return;
        const getThreshold = () =>
            el.clientWidth >= 1024 ? 100 : el.clientWidth >= 640 ? 80 : 60;
        const onScroll = () => setScrolled(el.scrollTop > getThreshold());
        el.addEventListener("scroll", onScroll, { passive: true });
        return () => el.removeEventListener("scroll", onScroll);
    }, []);

    const handleDismiss = () => {
        setDismissed(true);
        localStorage.setItem("lms-updates-dismissed", "1");
    };
    const handleRestore = () => {
        setDismissed(false);
        localStorage.removeItem("lms-updates-dismissed");
    };

    /* Carousel fully visible only when not scrolled AND not dismissed */
    const carouselVisible = !dismissed && !scrolled;
    const dur = reducedMotion ? "none" :
        "max-height 0.3s ease-in-out, opacity 0.25s ease-in-out, padding 0.3s ease-in-out";
    const FILTERS = [
        { id: "all", label: "All" },
        { id: "ongoing", label: "Ongoing" },
        { id: "completed", label: "Completed" },
    ];

    const filteredCourses =
        courseFilter === "all" ? courses : courses.filter((c) => c.status === courseFilter);

    return (
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-50 dark:bg-[#0f1117]">
            <HomeHeader userName="Anand" />

            {/* ── Animated carousel strip (auto-hides on scroll) ── */}
            <div
                aria-hidden={!carouselVisible}
                className="shrink-0 overflow-hidden px-5 sm:px-6"
                style={{
                    maxHeight: carouselVisible ? "160px" : "0px",
                    opacity: carouselVisible ? 1 : 0,
                    paddingTop: carouselVisible ? "16px" : "0",
                    paddingBottom: carouselVisible ? "8px" : "0",
                    pointerEvents: carouselVisible ? "auto" : "none",
                    transition: dur,
                }}
            >
                <UpdatesCarousel compact onDismiss={handleDismiss} suspended={!carouselVisible} />
            </div>

            {/* Restore pill – only when manually dismissed via × */}
            {dismissed && (
                <div className="shrink-0 px-5 sm:px-6 py-1.5 flex items-center">
                    <button
                        onClick={handleRestore}
                        className="flex items-center gap-1.5 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-600/10 border border-indigo-200 dark:border-indigo-500/25 px-3 py-1 rounded-full hover:bg-indigo-100 dark:hover:bg-indigo-600/20 transition-all cursor-pointer"
                    >
                        <Zap size={10} /> Show Updates
                    </button>
                </div>
            )}

            <main ref={mainRef} className="flex-1 overflow-y-auto px-5 sm:px-6 py-6 space-y-8">

                {/* ── Quick Stats ── */}
                <section aria-label="Quick stats">
                    <SectionHeading
                        icon={LayoutGrid}
                        title="Quick Stats"
                        iconColor="text-violet-600 dark:text-violet-400"
                    />
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {stats.map((stat) => <StatsCard key={stat.id} stat={stat} />)}
                    </div>
                </section>

                {/* ── Continue Learning + Live Sessions ── */}
                <div className="grid grid-cols-1 xl:grid-cols-[1fr_420px] gap-6">
                    <section aria-label="Continue learning">
                        <SectionHeading icon={BookOpen} title="Continue Learning" />
                        <ContinueLearningCard data={continueLearning} onResume={() => { }} />
                    </section>

                    <section aria-label="Upcoming live sessions">
                        <SectionHeading
                            icon={Video}
                            title="Upcoming Live Sessions"
                            actionLabel="View all"
                            iconColor="text-rose-500 dark:text-rose-400"
                        />
                        <div className="space-y-3">
                            {liveSessions.map((session) => (
                                <LiveSessionCard key={session.id} session={session} onJoin={() => { }} />
                            ))}
                        </div>
                    </section>
                </div>

                {/* ── My Courses Grid ── */}
                <section aria-label="My courses">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-2">
                            <BookOpen size={15} className="text-indigo-500 dark:text-indigo-400" />
                            <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">My Courses</h2>
                            <span className="text-[10px] text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] px-2 py-0.5 rounded-full">
                                {courses.length} enrolled
                            </span>
                        </div>

                        {/* Filter tabs */}
                        <div className="flex items-center gap-1 bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] p-1 rounded-xl self-start sm:self-auto shadow-sm dark:shadow-none">
                            {FILTERS.map(({ id, label }) => (
                                <button
                                    key={id}
                                    onClick={() => setCourseFilter(id)}
                                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer ${courseFilter === id
                                        ? "bg-indigo-50 dark:bg-indigo-600/25 border border-indigo-200 dark:border-indigo-500/35 text-indigo-700 dark:text-indigo-300"
                                        : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 border border-transparent"
                                        }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {filteredCourses.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                            {filteredCourses.map((course) => (
                                <CourseCard key={course.id} course={course} onOpen={() => { }} />
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
                            <div className="text-3xl">📭</div>
                            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">No {courseFilter} courses found</p>
                            <p className="text-xs text-slate-400 dark:text-slate-500">Try switching to a different filter</p>
                        </div>
                    )}
                </section>

                <div className="h-4" />
            </main>
        </div>
    );
};

export default HomePage;
