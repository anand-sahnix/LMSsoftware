/**
 * ContinueLearningCard – Light & Dark theme aware.
 */

import React from "react";
import { PlayCircle, BookOpen, User, ChevronRight } from "lucide-react";

const ContinueLearningCard = ({ data, onResume }) => {
    const {
        courseTitle, module, moduleName, lessonNumber,
        lessonTitle, progress, totalLessons, completedLessons, instructor,
    } = data;

    return (
        <div className="relative overflow-hidden rounded-2xl border border-indigo-200 dark:border-indigo-500/25 bg-white dark:bg-[#13151f] p-5 sm:p-6 animate-fade-in-up">

            {/* ── Decorative gradient glow ── */}
            <div aria-hidden className="pointer-events-none absolute -top-14 -right-14 w-52 h-52 rounded-full bg-indigo-100 dark:bg-indigo-600/15 blur-3xl" />
            <div aria-hidden className="pointer-events-none absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-violet-100 dark:bg-violet-600/10 blur-2xl" />

            {/* ── Content ── */}
            <div className="relative flex flex-col sm:flex-row sm:items-center gap-5">

                {/* Play icon box */}
                <div className="shrink-0 w-14 h-14 rounded-2xl bg-indigo-100 dark:bg-indigo-600/20 border border-indigo-200 dark:border-indigo-500/30 flex items-center justify-center shadow-lg shadow-indigo-600/10">
                    <PlayCircle size={28} className="text-indigo-600 dark:text-indigo-400" />
                </div>

                {/* Text block */}
                <div className="flex-1 min-w-0">
                    {/* Breadcrumb */}
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500 mb-1 flex-wrap">
                        <BookOpen size={11} className="text-indigo-500 dark:text-indigo-400 shrink-0" />
                        <span className="text-indigo-600 dark:text-indigo-400">{courseTitle}</span>
                        <ChevronRight size={11} />
                        <span>{module}</span>
                        <ChevronRight size={11} />
                        <span className="text-slate-500 dark:text-slate-400">Lesson {lessonNumber}</span>
                    </div>

                    {/* Lesson title */}
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug truncate">
                        {lessonTitle}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{moduleName}</p>

                    {/* Progress bar */}
                    <div className="mt-3">
                        <div className="flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500 mb-1.5">
                            <span>{completedLessons} / {totalLessons} lessons</span>
                            <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{progress}%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 dark:bg-[#1e2033] rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-indigo-600 to-violet-500 rounded-full transition-all duration-700"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>

                    {/* Instructor */}
                    <div className="flex items-center gap-1.5 mt-2.5 text-[11px] text-slate-400 dark:text-slate-500">
                        <User size={11} />
                        <span>{instructor}</span>
                    </div>
                </div>

                {/* CTA – button stays white text on indigo bg in both themes */}
                <div className="shrink-0">
                    <button
                        id="resume-learning-btn"
                        onClick={onResume}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-600/25 hover:shadow-indigo-500/40 transition-all duration-200 cursor-pointer whitespace-nowrap"
                    >
                        <PlayCircle size={15} />
                        Resume Learning
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ContinueLearningCard;
