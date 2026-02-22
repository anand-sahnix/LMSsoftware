/**
 * UpdatesCarousel.jsx
 * ────────────────────
 * A fully custom, zero-dependency carousel for the LMS Home Page.
 *
 * Features:
 *   • Auto-slides every 5 s, pauses on hover
 *   • Keyboard-accessible arrow navigation
 *   • Dot indicators + prev/next arrow buttons
 *   • Smooth CSS translate transition (no layout shift)
 *   • Looping via modular index
 *   • Dark / Light theme compatible
 *
 * Sub-components (all in this file):
 *   UpdateBadge       – category pill
 *   UpdateSlideCard   – individual slide card
 *   CarouselNav       – arrow + dot controls
 *   UpdatesCarousel   – main export
 *
 * Props:
 *   slides  – array (defaults to bundled SLIDES)
 *   title   – section heading string
 */

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
    ChevronLeft, ChevronRight, Calendar, Clock,
    ArrowRight, Zap, Megaphone, Rocket, Radio, Gift, X,
} from "lucide-react";
import { carouselSlides as SLIDES } from "../data/homeData";

/* ── Badge config per category ── */
const BADGE = {
    webinar: { label: "Webinar", icon: Radio, bg: "bg-violet-50 dark:bg-violet-600/15", border: "border-violet-200 dark:border-violet-500/30", text: "text-violet-700 dark:text-violet-300" },
    event: { label: "Live Event", icon: Calendar, bg: "bg-rose-50   dark:bg-rose-600/15", border: "border-rose-200   dark:border-rose-500/30", text: "text-rose-700   dark:text-rose-300" },
    announcement: { label: "Update", icon: Megaphone, bg: "bg-amber-50  dark:bg-amber-500/15", border: "border-amber-200  dark:border-amber-400/30", text: "text-amber-700  dark:text-amber-300" },
    course: { label: "New Course", icon: Rocket, bg: "bg-emerald-50 dark:bg-emerald-600/15", border: "border-emerald-200 dark:border-emerald-500/30", text: "text-emerald-700 dark:text-emerald-300" },
    offer: { label: "Special Offer", icon: Gift, bg: "bg-cyan-50   dark:bg-cyan-600/15", border: "border-cyan-200   dark:border-cyan-500/30", text: "text-cyan-700   dark:text-cyan-300" },
};

/* Colour band at the top of each card */
const BAND = {
    webinar: "from-violet-500 to-purple-500",
    event: "from-rose-500   to-pink-500",
    announcement: "from-amber-400  to-orange-500",
    course: "from-emerald-500 to-teal-500",
    offer: "from-cyan-500   to-sky-500",
};

/* ═══════════════════════════════════════
   UpdateBadge
═══════════════════════════════════════ */
const UpdateBadge = ({ type }) => {
    const cfg = BADGE[type] ?? BADGE.announcement;
    const Icon = cfg.icon;
    return (
        <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${cfg.bg} ${cfg.border} ${cfg.text}`}>
            <Icon size={9} />
            {cfg.label}
        </span>
    );
};

/* ═══════════════════════════════════════
   UpdateSlideCard
═══════════════════════════════════════ */
const UpdateSlideCard = ({ slide, compact = false }) => {
    const band = BAND[slide.type] ?? BAND.announcement;

    /* ── Compact / announcement-bar variant ── */
    if (compact) {
        return (
            <div className="h-full w-full bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] rounded-2xl overflow-hidden flex items-center gap-4 px-4 shadow-sm">
                {/* Left accent strip */}
                <div className={`w-1 self-stretch my-3 rounded-full bg-gradient-to-b ${band} shrink-0`} />
                {/* Emoji */}
                <span className="text-2xl shrink-0 select-none">{slide.emoji}</span>
                {/* Text block */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                        <UpdateBadge type={slide.type} />
                        <span className="hidden sm:flex items-center gap-1 text-[10px] text-slate-400 dark:text-slate-500">
                            <Calendar size={9} /> {slide.date} · {slide.time}
                        </span>
                    </div>
                    <h3 className="text-xs font-bold text-slate-900 dark:text-white truncate leading-snug">{slide.title}</h3>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 truncate hidden md:block">{slide.description}</p>
                </div>
                {/* CTA */}
                <button className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-[11px] font-semibold bg-gradient-to-r ${band} text-white shadow-sm transition-all cursor-pointer hover:opacity-90 active:scale-[.97]`}>
                    {slide.cta ?? "Learn More"} <ArrowRight size={10} />
                </button>
            </div>
        );
    }

    return (
        <div className="h-full w-full bg-white dark:bg-[#13151f] border border-slate-200 dark:border-[#2a2d3e] rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-md hover:shadow-black/5 dark:hover:shadow-black/20 transition-shadow duration-200">
            {/* Gradient top band */}
            <div className={`h-1.5 bg-gradient-to-r ${band} shrink-0`} />

            <div className="flex flex-col sm:flex-row flex-1 gap-0 min-h-0">
                {/* Emoji / icon column */}
                <div className={`hidden sm:flex w-28 shrink-0 bg-gradient-to-br ${band} items-center justify-center`}>
                    <span className="text-5xl drop-shadow-sm select-none">{slide.emoji}</span>
                </div>

                {/* Content column */}
                <div className="flex-1 flex flex-col px-5 py-4 gap-3 min-w-0">
                    {/* Top row: badge + date */}
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                        <UpdateBadge type={slide.type} />
                        <div className="flex items-center gap-1 text-[11px] text-slate-400 dark:text-slate-500">
                            <Calendar size={10} />
                            <span>{slide.date}</span>
                            <span className="text-slate-300 dark:text-slate-600 mx-0.5">·</span>
                            <Clock size={10} />
                            <span>{slide.time}</span>
                        </div>
                    </div>

                    {/* Title */}
                    <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug mb-1 line-clamp-2">
                            {slide.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                            {slide.description}
                        </p>
                    </div>

                    {/* Speaker / host */}
                    {slide.host && (
                        <div className="flex items-center gap-2">
                            <div className="w-5 h-5 rounded-full bg-indigo-600 flex items-center justify-center text-[8px] font-bold text-white shrink-0">
                                {slide.host.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
                            </div>
                            <span className="text-[11px] text-slate-400 dark:text-slate-500 truncate">
                                {slide.hostRole ? `${slide.host} · ${slide.hostRole}` : slide.host}
                            </span>
                        </div>
                    )}

                    {/* CTA */}
                    <div className="mt-auto pt-1">
                        <button className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r ${band} text-white shadow-md transition-all duration-200 cursor-pointer hover:opacity-90 hover:shadow-lg active:scale-[.98]`}>
                            {slide.cta ?? "Learn More"}
                            <ArrowRight size={11} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

/* ═══════════════════════════════════════
   CarouselNav  (arrows + dots)
═══════════════════════════════════════ */
const CarouselNav = ({ total, current, onPrev, onNext, onDot }) => (
    <div className="flex items-center justify-between mt-3">
        {/* Dot indicators */}
        <div className="flex items-center gap-1.5">
            {Array.from({ length: total }).map((_, i) => (
                <button
                    key={i}
                    onClick={() => onDot(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`rounded-full transition-all duration-300 cursor-pointer ${i === current ? "w-5 h-2 bg-indigo-600 dark:bg-indigo-400" : "w-2 h-2 bg-slate-300 dark:bg-slate-600 hover:bg-slate-400 dark:hover:bg-slate-500"}`}
                />
            ))}
        </div>

        {/* Arrows */}
        <div className="flex items-center gap-1.5">
            <button
                onClick={onPrev}
                aria-label="Previous slide"
                className="w-8 h-8 rounded-xl flex items-center justify-center border border-slate-200 dark:border-[#2a2d3e] text-slate-500 dark:text-slate-400 hover:border-indigo-300 dark:hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-600/10 transition-all duration-200 cursor-pointer"
            >
                <ChevronLeft size={15} />
            </button>
            <button
                onClick={onNext}
                aria-label="Next slide"
                className="w-8 h-8 rounded-xl flex items-center justify-center border border-slate-200 dark:border-[#2a2d3e] text-slate-500 dark:text-slate-400 hover:border-indigo-300 dark:hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-600/10 transition-all duration-200 cursor-pointer"
            >
                <ChevronRight size={15} />
            </button>
        </div>
    </div>
);

/* ═══════════════════════════════════════
   UpdatesCarousel  (main export)
═══════════════════════════════════════ */
const UpdatesCarousel = ({ slides = SLIDES, title = "What's New", compact = false, onDismiss, suspended = false }) => {
    const [current, setCurrent] = useState(0);
    const [paused, setPaused] = useState(false);
    const [animDir, setAnimDir] = useState(null); // "left" | "right"
    const timerRef = useRef(null);
    const total = slides.length;

    /* Navigate helper */
    const go = useCallback((next, dir = "left") => {
        setAnimDir(dir);
        setCurrent((next + total) % total);
    }, [total]);

    const prev = useCallback(() => go(current - 1, "right"), [current, go]);
    const next = useCallback(() => go(current + 1, "left"), [current, go]);

    /* Auto-slide — also paused when suspended (carousel is CSS-hidden) */
    useEffect(() => {
        if (paused || suspended) return;
        timerRef.current = setInterval(next, 5000);
        return () => clearInterval(timerRef.current);
    }, [paused, next, suspended]);

    /* Reset animation direction after transition */
    useEffect(() => {
        if (!animDir) return;
        const t = setTimeout(() => setAnimDir(null), 350);
        return () => clearTimeout(t);
    }, [animDir, current]);

    /* Keyboard support */
    const handleKey = (e) => {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
    };

    const slide = slides[current];

    /* Slide viewport: 80px tall when compact, 148px when full */
    const viewportH = compact ? 80 : 148;

    return (
        <section
            aria-label="Updates and announcements"
            aria-roledescription="carousel"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onKeyDown={handleKey}
            tabIndex={0}
            className="outline-none"
        >
            {/* Section heading */}
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                    <Zap size={14} className="text-indigo-500 dark:text-indigo-400" />
                    <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">{title}</h2>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-[#1e2033] border border-slate-200 dark:border-[#2a2d3e] px-2 py-0.5 rounded-full">
                        {current + 1} / {total}
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400 dark:text-slate-500">
                        <div className={`w-1.5 h-1.5 rounded-full ${paused ? "bg-slate-400" : "bg-emerald-400 animate-pulse"}`} />
                        {paused ? "Paused" : "Auto-playing"}
                    </div>
                    {onDismiss && (
                        <button
                            onClick={onDismiss}
                            aria-label="Dismiss updates"
                            className="w-5 h-5 rounded-md flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1e2033] transition-all cursor-pointer"
                        >
                            <X size={11} />
                        </button>
                    )}
                </div>
            </div>

            {/* Slide viewport */}
            <div className="relative overflow-hidden rounded-2xl" style={{ height: viewportH }}>
                {slides.map((s, i) => {
                    let xClass = "translate-x-full";
                    if (i === current) xClass = "translate-x-0";
                    else if (
                        (animDir === "left" && i === (current - 1 + total) % total) ||
                        (animDir === "right" && i === (current + 1) % total)
                    ) {
                        xClass = animDir === "left" ? "-translate-x-full" : "translate-x-full";
                    }
                    return (
                        <div
                            key={s.id}
                            aria-roledescription="slide"
                            aria-label={`Slide ${i + 1} of ${total}: ${s.title}`}
                            aria-hidden={i !== current}
                            className={`absolute inset-0 transition-transform duration-350 ease-in-out ${i === current ? "translate-x-0" : i === (current + 1) % total ? "translate-x-full" : "-translate-x-full"}`}
                        >
                            <UpdateSlideCard slide={s} compact={compact} />
                        </div>
                    );
                })}
            </div>

            {/* Navigation */}
            <CarouselNav
                total={total}
                current={current}
                onPrev={prev}
                onNext={next}
                onDot={(i) => go(i, i > current ? "left" : "right")}
            />
        </section>
    );
};

export default UpdatesCarousel;
