/**
 * App.jsx – Root component
 * ─────────────────────────
 * Manages navigation between pages via a simple `activePage` state.
 * No external router needed – the sidebar nav drives page switching.
 *
 * Auth guard:
 *   The entire layout is wrapped in <ProtectedRoute>.
 *   If the user is not authenticated, ProtectedRoute renders <AuthPage>
 *   instead of the main app. After login, the normal shell appears.
 *
 * Pages:
 *   "home"        → HomePage
 *   "discussions" → Discussion view (CourseHeader + DiscussionPanel + MessageInput)
 */

import React, { useState, useCallback } from "react";
import Sidebar from "./components/Sidebar";
import CourseHeader from "./components/CourseHeader";
import DiscussionPanel from "./components/DiscussionPanel";
import MessageInput from "./components/MessageInput";
import ParticipantPanel from "./components/ParticipantPanel";
import HomePage from "./components/HomePage";
import ProtectedRoute from "./components/ProtectedRoute";
import MyCoursesPage from "./components/MyCoursesPage";
import CourseDetailPage from "./components/CourseDetailPage";
import LessonPlayerPage from "./components/LessonPlayerPage";
import ProgressDashboardPage from "./components/ProgressDashboardPage";
import CertificatePage from "./components/CertificatePage";
import { dummyMessages } from "./data/messages";

/* ── Simulated mentor auto-replies ── */
const MENTOR_REPLIES = [
  "That's a great question! Custom hooks should encapsulate any stateful logic or side-effects you find yourself repeating across components. Ask yourself: 'Is this logic reusable?' If yes, extract it into a hook.",
  "Think of custom hooks as your personal React utility library. Group related state and effects together, and keep the hook's API clean with a descriptive name like `useFormValidation` or `useDebounce`.",
  "Excellent thinking! Remember, custom hooks must start with `use` — that's how React knows to apply the rules of hooks to them. The name communicates intent clearly to other developers.",
  "Consider testing your custom hooks with `renderHook` from React Testing Library. It lets you test the hook's logic in isolation without needing a UI component.",
];
let replyIndex = 0;

/* ───────────────────────────────────────
   Discussion view (inner page component)
───────────────────────────────────────── */
function DiscussionPage() {
  const [messages, setMessages] = useState(dummyMessages);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = useCallback((text) => {
    const userMsg = {
      id: Date.now(),
      sender: "You",
      avatar: "ME",
      role: "self",
      text,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      reactions: [],
    };
    setMessages((prev) => [...prev, userMsg]);

    const t1 = setTimeout(() => {
      setIsTyping(true);
      const t2 = setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: "Mr. Arjun Mehta",
            avatar: "AM",
            role: "mentor",
            text: MENTOR_REPLIES[replyIndex++ % MENTOR_REPLIES.length],
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            reactions: [],
          },
        ]);
        setIsTyping(false);
      }, 2500);
      return () => clearTimeout(t2);
    }, 800);
    return () => clearTimeout(t1);
  }, []);

  return (
    <>
      <CourseHeader />
      <DiscussionPanel messages={messages} isTyping={isTyping} />
      <MessageInput onSend={handleSend} />
    </>
  );
}

/* ───────────────────────────────────────
   Root App
───────────────────────────────────────── */
function App() {
  const [activePage, setActivePage] = useState("home");
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [selectedLessonId, setSelectedLessonId] = useState(null);

  const handleOpenCourse = useCallback((id) => {
    setSelectedCourseId(id);
    setActivePage("course-detail");
  }, []);

  const handlePlayLesson = useCallback((id) => {
    setSelectedLessonId(id);
    setActivePage("lesson-player");
  }, []);

  return (
    /*
     * ProtectedRoute checks auth state:
     *   – Still loading localStorage → shows branded splash
     *   – Not authenticated         → shows AuthPage (Sign In → OTP)
     *   – Authenticated             → renders the main LMS shell below
     */
    <ProtectedRoute>
      <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-[#0f1117]">
        <Sidebar activePage={activePage} onNavigate={setActivePage} />

        <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {activePage === "home" && <HomePage />}
          {activePage === "courses" && <MyCoursesPage onOpenCourse={handleOpenCourse} />}
          {activePage === "progress" && <ProgressDashboardPage onOpenCourse={handleOpenCourse} />}
          {activePage === "certs" && <CertificatePage onOpenCourse={handleOpenCourse} />}
          {activePage === "course-detail" && (
            <CourseDetailPage
              courseId={selectedCourseId}
              onBack={() => setActivePage("courses")}
              onPlayLesson={handlePlayLesson}
            />
          )}
          {activePage === "lesson-player" && (
            <LessonPlayerPage
              courseId={selectedCourseId}
              lessonId={selectedLessonId}
              onBack={() => setActivePage("course-detail")}
              onNavigateLesson={(id) => setSelectedLessonId(id)}
            />
          )}

          {activePage === "discussions" && (
            <div className="flex flex-1 min-w-0 overflow-hidden">
              <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <DiscussionPage />
              </div>
              <ParticipantPanel />
            </div>
          )}

          {/* Placeholder – only shown for nav items that have no page yet */}
          {!["home", "courses", "discussions", "course-detail", "lesson-player", "progress", "certs"].includes(activePage) && (
            <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center p-8 bg-slate-50 dark:bg-[#0f1117]">
              <div className="text-5xl">🚧</div>
              <p className="text-slate-700 dark:text-slate-300 font-bold text-lg capitalize">{activePage} Page</p>
              <p className="text-slate-400 dark:text-slate-500 text-sm">This section is coming soon.</p>
              <button
                onClick={() => setActivePage("home")}
                className="mt-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer"
              >
                ← Back to Home
              </button>
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}

export default App;
