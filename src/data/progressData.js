/**
 * progressData.js
 * ────────────────
 * Derived from allCourses + hand-crafted weekly/monthly activity data.
 * Replace with API calls for real backend integration.
 */

import { allCourses } from "./coursesData";

/* ── Course-level stats (derived from catalogue) ── */
export const courseStats = allCourses.map((c) => ({
    id: c.id,
    title: c.title,
    emoji: c.emoji,
    color: c.color,
    category: c.category,
    instructor: c.instructor,
    progress: c.progress,
    status: c.status,
    completedLessons: c.completedLessons,
    totalLessons: c.totalLessons,
    enrolledOn: c.enrolledOn,
    duration: c.duration,
    rating: c.rating,
}));

/* ── Aggregate totals ── */
export const overallStats = (() => {
    const total = allCourses.length;
    const ongoing = allCourses.filter((c) => c.status === "ongoing").length;
    const completed = allCourses.filter((c) => c.status === "completed").length;
    const notStart = allCourses.filter((c) => c.status === "not-started").length;

    const totalLessons = allCourses.reduce((s, c) => s + c.totalLessons, 0);
    const completedLessons = allCourses.reduce((s, c) => s + c.completedLessons, 0);
    const overallPct = Math.round((completedLessons / totalLessons) * 100);

    const certEarned = allCourses.filter((c) => c.status === "completed").length; // assume cert per completed

    return { total, ongoing, completed, notStart, totalLessons, completedLessons, overallPct, certEarned };
})();

/* ── Weekly activity (last 7 days, Mo → Su) ── */
export const weeklyActivity = [
    { day: "Mon", lessons: 3, minutes: 42 },
    { day: "Tue", lessons: 5, minutes: 68 },
    { day: "Wed", lessons: 2, minutes: 28 },
    { day: "Thu", lessons: 7, minutes: 94 },
    { day: "Fri", lessons: 4, minutes: 55 },
    { day: "Sat", lessons: 6, minutes: 80 },
    { day: "Sun", lessons: 1, minutes: 14 },
];

/* ── Monthly trend (last 8 weeks) ── */
export const monthlyTrend = [
    { week: "Jan W1", lessons: 18 },
    { week: "Jan W2", lessons: 24 },
    { week: "Jan W3", lessons: 15 },
    { week: "Jan W4", lessons: 30 },
    { week: "Feb W1", lessons: 22 },
    { week: "Feb W2", lessons: 28 },
    { week: "Feb W3", lessons: 35 },
    { week: "Feb W4", lessons: 28 },
];

/* ── Study streak (last 28 days – 1=active, 0=inactive) ── */
export const streakGrid = (() => {
    // Pattern: mostly active with a few gaps
    const pattern = [1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1];
    return pattern.map((active, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (27 - i));
        return {
            date: d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" }),
            active,
            lessons: active ? Math.floor(Math.random() * 5) + 1 : 0,
        };
    });
})();

/* ── Current streak count ── */
export const currentStreak = (() => {
    let s = 0;
    for (let i = streakGrid.length - 1; i >= 0; i--) {
        if (streakGrid[i].active) s++; else break;
    }
    return s;
})();

/* ── Best streak ── */
export const bestStreak = 14;

/* ── Milestones ── */
export const MILESTONES = [
    { id: 1, icon: "🎯", label: "First Lesson", desc: "Completed your very first lesson", achieved: true },
    { id: 2, icon: "🔥", label: "7-Day Streak", desc: "Studied 7 days in a row", achieved: true },
    { id: 3, icon: "📚", label: "10 Lessons Done", desc: "Completed 10 lessons total", achieved: true },
    { id: 4, icon: "🏅", label: "First Course Done", desc: "Completed your first full course", achieved: true },
    { id: 5, icon: "💯", label: "50 Lessons Done", desc: "Completed 50 lessons total", achieved: true },
    { id: 6, icon: "🌟", label: "3 Courses Done", desc: "Completed 3 full courses", achieved: false },
    { id: 7, icon: "🚀", label: "100 Lessons Done", desc: "Completed 100 lessons total", achieved: false },
    { id: 8, icon: "🏆", label: "14-Day Streak", desc: "Studied 14 days in a row", achieved: false },
];
