/**
 * dummyMessages – seed data for the Discussion Panel.
 * Each message has:
 *   id        – unique key for React rendering
 *   sender    – display name
 *   avatar    – initials shown in the avatar circle
 *   role      – "mentor" | "student"  (drives bubble colour)
 *   text      – message body
 *   time      – formatted timestamp string
 *   reactions – emoji reactions list (optional)
 */
export const dummyMessages = [
    {
        id: 1,
        sender: "Mr. Arjun Mehta",
        avatar: "AM",
        role: "mentor",
        text: "👋 Welcome everyone to Module 3 – Advanced React Patterns! Today we'll cover Context API, Custom Hooks, and Performance Optimisation. Feel free to drop questions anytime.",
        time: "09:00 AM",
        reactions: ["👍 12", "🔥 5"],
    },
    {
        id: 2,
        sender: "Priya Sharma",
        avatar: "PS",
        role: "student",
        text: "Thanks, Sir! Quick question – should we use Context API or Redux for a mid-sized project?",
        time: "09:03 AM",
        reactions: ["👍 4"],
    },
    {
        id: 3,
        sender: "Mr. Arjun Mehta",
        avatar: "AM",
        role: "mentor",
        text: "Great question, Priya! For mid-sized apps, Context API is usually sufficient. Redux shines when you have highly complex state logic, many async actions, or need powerful DevTools. Start with Context and migrate only if pain points appear.",
        time: "09:06 AM",
        reactions: ["💡 8", "👍 10"],
    },
    {
        id: 4,
        sender: "Rohan Verma",
        avatar: "RV",
        role: "student",
        text: "Could you share a real-world example where Context re-renders caused performance issues?",
        time: "09:10 AM",
        reactions: [],
    },
    {
        id: 5,
        sender: "Mr. Arjun Mehta",
        avatar: "AM",
        role: "mentor",
        text: "Absolutely! Imagine a theme context wrapping your entire app. Every time the theme switches, every consumer re-renders. Splitting contexts (ThemeContext, UserContext) or using `useMemo` solves this elegantly.",
        time: "09:13 AM",
        reactions: ["🙌 6", "💡 4"],
    },
    {
        id: 6,
        sender: "Ananya Iyer",
        avatar: "AI",
        role: "student",
        text: "I've been struggling with the useReducer pattern. Is it always better than useState for complex state?",
        time: "09:18 AM",
        reactions: ["👍 3"],
    },
    {
        id: 7,
        sender: "Karan Patel",
        avatar: "KP",
        role: "student",
        text: "Same here, Ananya! I end up nesting multiple useState hooks and it gets messy.",
        time: "09:19 AM",
        reactions: [],
    },
    {
        id: 8,
        sender: "Mr. Arjun Mehta",
        avatar: "AM",
        role: "mentor",
        text: "Good thread! Rule of thumb: if your state has multiple sub-values that update together, or the new state depends on the old one, go with useReducer. It keeps transitions predictable and testable. Think of it as a mini Redux for a single component.",
        time: "09:22 AM",
        reactions: ["🔥 7", "💡 9", "👍 15"],
    },
    {
        id: 9,
        sender: "Priya Sharma",
        avatar: "PS",
        role: "student",
        text: "That mental model really helps! So reducer = when transitions matter, useState = simple local UI state. Got it ✅",
        time: "09:25 AM",
        reactions: ["👍 5"],
    },
    {
        id: 10,
        sender: "You",
        avatar: "ME",
        role: "self",
        text: "Sir, could we also discuss best practices for writing custom hooks? I find it hard to decide what logic to extract.",
        time: "09:28 AM",
        reactions: [],
    },
];
