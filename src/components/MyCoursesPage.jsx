/**
 * MyCoursesPage.jsx
 * ──────────────────
 * Full "My Courses" page for the LMS.
 *
 * Sections:
 *  1. CoursesHeader  – sticky top bar: title, subtitle, live search
 *  2. StatsStrip     – 4 stat pills: Total / Ongoing / Completed / Not Started
 *  3. FilterBar      – status tab-pills + category dropdown + sort dropdown
 *  4. Course grid    – responsive 1→2→3 col, uses existing <CourseCard />
 *  5. EmptyState     – friendly message when no results match the filters
 *
 * All filtering / sorting is done client-side with useMemo for instant UX.
 * To wire a real backend, replace the `allCourses` import with an API call
 * and pass the data down – the component logic stays identical.
 */

import React, { useState, useMemo } from "react";
import {
    BookOpen, Search, X, SlidersHorizontal,
    ChevronDown, GraduationCap, Flame, CheckCircle, Clock,
    ArrowRight, Filter,
} from "lucide-react";
import CourseCard from "./CourseCard";
import { allCourses, CATEGORIES, SORT_OPTIONS } from "../data/coursesData";

/* ══════════════════════════════════════════════════════════
   1. CoursesHeader
   ══════════════════════════════════════════════════════════ */
const CoursesHeader = ({ query, onQueryChange }) => (
    <header className="w-full bg-white dark:bg-[#13151f] border-b border-slate-200 dark:border-[#2a2d3e] px-6 py-4 shrink-0">
        <div className="flex items-center justify-between gap-4 flex-wrap">

            {/* Left: icon + title */}
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-600/20 border border-indigo-200 dark:border-indigo-500/30 flex items-center justify-center shrink-0">
                    <BookOpen size={18} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                    <h1 className="text-base font-bold text-slate-900 dark:text-white leading-tight">My Courses</h1>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">All courses you are enrolled in</p>
                </div>
            </div>

            {/* Right: live search */}
            <div className="relative flex items-center">
                <Search size={14} className="absolute left-3 text-slate-400 dark:text-slate-500 pointer-events-none" />
                <input
                    id="courses-search"
                    type="text"
                    value={query}
                    onChange={(e) => onQueryChange(e.target.value)}
                    placeholder="Search by title, instructor, or topic…"
                    className="bg-slate-100 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] focus:border-indigo-400 dark:focus:border-indigo-500/50 text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl pl-9 pr-9 py-2 w-56 sm:w-72 outline-none transition-all duration-200 focus:w-80 sm:focus:w-96"
                />
                {query && (
                    <button
                        onClick={() => onQueryChange("")}
                        className="absolute right-3 text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 transition-colors cursor-pointer"
                        aria-label="Clear search"
                    >
                        <X size={13} />
                    </button>
                )}
            </div>
        </div>
    </header>
);

/* ══════════════════════════════════════════════════════════
   2. StatsStrip
   ══════════════════════════════════════════════════════════ */
const STAT_META = [
    { key: "total", label: "Total Enrolled", icon: GraduationCap, bg: "bg-indigo-50 dark:bg-indigo-600/10", border: "border-indigo-200 dark:border-indigo-500/20", text: "text-indigo-600 dark:text-indigo-400" },
    { key: "ongoing", label: "In Progress", icon: Flame, bg: "bg-amber-50  dark:bg-amber-500/10", border: "border-amber-200  dark:border-amber-400/20", text: "text-amber-600  dark:text-amber-400" },
    { key: "completed", label: "Completed", icon: CheckCircle, bg: "bg-emerald-50 dark:bg-emerald-600/10", border: "border-emerald-200 dark:border-emerald-500/20", text: "text-emerald-600 dark:text-emerald-400" },
    { key: "notStarted", label: "Not Started", icon: Clock, bg: "bg-slate-100 dark:bg-slate-700/20", border: "border-slate-200  dark:border-slate-600/30", text: "text-slate-500  dark:text-slate-400" },
];

const StatsStrip = ({ stats }) => (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {STAT_META.map(({ key, label, icon: Icon, bg, border, text }) => (
            <div
                key={key}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${bg} ${border} transition-all duration-200 animate-fade-in-up`}
            >
                <div className={`w-8 h-8 rounded-lg ${bg} ${border} border flex items-center justify-center shrink-0`}>
                    <Icon size={15} className={text} />
                </div>
                <div>
                    <p className={`text-xl font-extrabold leading-none ${text}`}>{stats[key]}</p>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">{label}</p>
                </div>
            </div>
        ))}
    </div>
);

/* ══════════════════════════════════════════════════════════
   3. FilterBar
   ══════════════════════════════════════════════════════════ */
const STATUS_TABS = [
    { id: "all", label: "All" },
    { id: "ongoing", label: "In Progress" },
    { id: "completed", label: "Completed" },
    { id: "not-started", label: "Not Started" },
];

const FilterBar = ({
    statusFilter, onStatusChange,
    category, onCategoryChange,
    sortBy, onSortChange,
    resultCount, totalCount,
}) => {
    const [catOpen, setCatOpen] = useState(false);
    const [sortOpen, setSortOpen] = useState(false);

    const currentSort = SORT_OPTIONS.find((o) => o.value === sortBy)?.label ?? "Sort";
    const currentCat = category === "All Categories" ? "Category" : category;

    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Status tabs */}
            <div className="flex items-center gap-1 bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] p-1 rounded-xl shadow-sm dark:shadow-none self-start">
                {STATUS_TABS.map(({ id, label }) => (
                    <button
                        key={id}
                        onClick={() => onStatusChange(id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${statusFilter === id
                            ? "bg-indigo-50 dark:bg-indigo-600/25 border border-indigo-200 dark:border-indigo-500/35 text-indigo-700 dark:text-indigo-300"
                            : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 border border-transparent"
                            }`}
                    >
                        {label}
                    </button>
                ))}
            </div>

            {/* Right side: dropdowns + results count */}
            <div className="flex items-center gap-2 flex-wrap">
                {/* Category dropdown */}
                <div className="relative">
                    <button
                        id="category-filter-btn"
                        onClick={() => { setCatOpen((p) => !p); setSortOpen(false); }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-500 hover:text-slate-900 dark:hover:text-slate-200 transition-all duration-200 cursor-pointer"
                    >
                        <Filter size={12} />
                        {currentCat}
                        <ChevronDown size={11} className={`transition-transform ${catOpen ? "rotate-180" : ""}`} />
                    </button>
                    {catOpen && (
                        <div className="absolute right-0 top-9 z-20 bg-white dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] rounded-xl shadow-xl shadow-black/10 dark:shadow-black/30 overflow-hidden animate-fade-in-up min-w-[180px]">
                            {CATEGORIES.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => { onCategoryChange(cat); setCatOpen(false); }}
                                    className={`w-full text-left px-4 py-2.5 text-xs transition-colors cursor-pointer ${category === cat
                                        ? "bg-indigo-50 dark:bg-indigo-600/20 text-indigo-700 dark:text-indigo-300 font-semibold"
                                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#252840] hover:text-slate-900 dark:hover:text-slate-200"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Sort dropdown */}
                <div className="relative">
                    <button
                        id="sort-btn"
                        onClick={() => { setSortOpen((p) => !p); setCatOpen(false); }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-500 hover:text-slate-900 dark:hover:text-slate-200 transition-all duration-200 cursor-pointer"
                    >
                        <SlidersHorizontal size={12} />
                        {currentSort}
                        <ChevronDown size={11} className={`transition-transform ${sortOpen ? "rotate-180" : ""}`} />
                    </button>
                    {sortOpen && (
                        <div className="absolute right-0 top-9 z-20 bg-white dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] rounded-xl shadow-xl shadow-black/10 dark:shadow-black/30 overflow-hidden animate-fade-in-up min-w-[200px]">
                            {SORT_OPTIONS.map(({ value, label }) => (
                                <button
                                    key={value}
                                    onClick={() => { onSortChange(value); setSortOpen(false); }}
                                    className={`w-full text-left px-4 py-2.5 text-xs transition-colors cursor-pointer ${sortBy === value
                                        ? "bg-indigo-50 dark:bg-indigo-600/20 text-indigo-700 dark:text-indigo-300 font-semibold"
                                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#252840] hover:text-slate-900 dark:hover:text-slate-200"
                                        }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Results count */}
                <span className="text-[11px] text-slate-400 dark:text-slate-500 whitespace-nowrap ml-1">
                    {resultCount === totalCount
                        ? `${totalCount} courses`
                        : `${resultCount} of ${totalCount} courses`
                    }
                </span>
            </div>
        </div>
    );
};

/* ══════════════════════════════════════════════════════════
   4. EmptyState
   ══════════════════════════════════════════════════════════ */
const EmptyState = ({ hasFilters, onClear }) => (
    <div className="flex flex-col items-center justify-center py-24 gap-4 text-center animate-fade-in-up">
        <div className="w-20 h-20 rounded-2xl bg-slate-100 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] flex items-center justify-center text-4xl shadow-inner">
            {hasFilters ? "🔍" : "📭"}
        </div>
        <div className="space-y-1">
            <p className="text-base font-bold text-slate-700 dark:text-slate-300">
                {hasFilters ? "No courses match your filters" : "No courses enrolled yet"}
            </p>
            <p className="text-sm text-slate-400 dark:text-slate-500 max-w-xs">
                {hasFilters
                    ? "Try adjusting your search, status filter, or category."
                    : "Explore the catalogue and enrol in your first course today!"}
            </p>
        </div>
        {hasFilters ? (
            <button
                onClick={onClear}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-all duration-200 cursor-pointer"
            >
                <X size={12} />
                Clear all filters
            </button>
        ) : (
            <button
                id="browse-courses-btn"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/25 hover:shadow-indigo-500/30 transition-all duration-200 cursor-pointer active:scale-[.98]"
            >
                Browse Courses
                <ArrowRight size={14} />
            </button>
        )}
    </div>
);

/* ══════════════════════════════════════════════════════════
   5. MyCoursesPage  (main export)
   ══════════════════════════════════════════════════════════ */
const MyCoursesPage = ({ onOpenCourse }) => {
    /* ── Filter + sort state ── */
    const [query, setQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [category, setCategory] = useState("All Categories");
    const [sortBy, setSortBy] = useState("recent");

    /* ── Computed stats (entire catalogue, unaffected by filters) ── */
    const stats = useMemo(() => ({
        total: allCourses.length,
        ongoing: allCourses.filter((c) => c.status === "ongoing").length,
        completed: allCourses.filter((c) => c.status === "completed").length,
        notStarted: allCourses.filter((c) => c.status === "not-started").length,
    }), []);

    /* ── Filtered + sorted courses ── */
    const filtered = useMemo(() => {
        return allCourses
            .filter((c) => {
                const q = query.toLowerCase();
                const matchesSearch =
                    c.title.toLowerCase().includes(q) ||
                    c.instructor.toLowerCase().includes(q) ||
                    c.tag.toLowerCase().includes(q);

                const matchesStatus =
                    statusFilter === "all" || c.status === statusFilter;

                const matchesCategory =
                    category === "All Categories" || c.category === category;

                return matchesSearch && matchesStatus && matchesCategory;
            })
            .sort((a, b) => {
                switch (sortBy) {
                    case "progress": return b.progress - a.progress;
                    case "title": return a.title.localeCompare(b.title);
                    case "rating": return b.rating - a.rating;
                    default: return new Date(b.enrolledOn) - new Date(a.enrolledOn); // recent
                }
            });
    }, [query, statusFilter, category, sortBy]);

    const hasFilters = query !== "" || statusFilter !== "all" || category !== "All Categories";

    const clearFilters = () => {
        setQuery("");
        setStatusFilter("all");
        setCategory("All Categories");
        setSortBy("recent");
    };

    return (
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-50 dark:bg-[#0f1117]">

            {/* ── Sticky page header ── */}
            <CoursesHeader query={query} onQueryChange={setQuery} />

            {/* ── Scrollable body ── */}
            <main className="flex-1 overflow-y-auto px-5 sm:px-6 py-6 space-y-6">

                {/* ── Stats strip ── */}
                <section aria-label="Enrolment statistics">
                    <StatsStrip stats={stats} />
                </section>

                {/* ── Filter bar ── */}
                <section aria-label="Filter and sort controls">
                    <FilterBar
                        statusFilter={statusFilter} onStatusChange={setStatusFilter}
                        category={category} onCategoryChange={setCategory}
                        sortBy={sortBy} onSortChange={setSortBy}
                        resultCount={filtered.length}
                        totalCount={allCourses.length}
                    />
                </section>

                {/* ── Course grid / empty state ── */}
                <section aria-label="Course list">
                    {filtered.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                            {filtered.map((course, index) => (
                                <div
                                    key={course.id}
                                    style={{ animationDelay: `${index * 40}ms` }}
                                >
                                    <CourseCard course={course} onOpen={() => onOpenCourse?.(course.id)} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <EmptyState hasFilters={hasFilters} onClear={clearFilters} />
                    )}
                </section>

                {/* Bottom breathing room */}
                <div className="h-6" />
            </main>
        </div>
    );
};

export default MyCoursesPage;
