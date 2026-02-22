/**
 * coursesData.js
 * ───────────────
 * Comprehensive course catalogue for the "My Courses" page.
 * 12 entries spanning 6 domains with all three statuses:
 *   "ongoing"     – in progress
 *   "completed"   – 100 % finished
 *   "not-started" – enrolled but not yet begun
 *
 * Each entry matches the shape expected by <CourseCard />.
 * To hook up a real backend, replace this array with an API call
 * in MyCoursesPage and pass the result as the `courses` prop.
 *
 * Extra fields (enrolledOn, duration, rating, category) are used
 * only in MyCoursesPage for filters / sort / stats — CourseCard
 * ignores any fields it doesn't destructure.
 */

export const allCourses = [
    /* ── Web Development ─────────────────────────────────────────── */
    {
        id: 1,
        title: "Full-Stack Web Development",
        instructor: "Mr. Arjun Mehta",
        progress: 68,
        status: "ongoing",
        tag: "React · Node.js · MongoDB",
        color: "indigo",
        emoji: "⚛️",
        totalLessons: 120,
        completedLessons: 82,
        enrolledOn: "2025-01-15",
        duration: "40 hrs",
        rating: 4.8,
        category: "Web Development",
    },
    {
        id: 2,
        title: "UI/UX Design Fundamentals",
        instructor: "Ms. Nisha Kapoor",
        progress: 100,
        status: "completed",
        tag: "Figma · Design Systems",
        color: "violet",
        emoji: "🎨",
        totalLessons: 18,
        completedLessons: 18,
        enrolledOn: "2024-10-20",
        duration: "12 hrs",
        rating: 4.9,
        category: "Design",
    },
    {
        id: 3,
        title: "Advanced TypeScript",
        instructor: "Ms. Priya Sharma",
        progress: 0,
        status: "not-started",
        tag: "TypeScript · Generics · DX",
        color: "cyan",
        emoji: "🔷",
        totalLessons: 35,
        completedLessons: 0,
        enrolledOn: "2025-02-10",
        duration: "18 hrs",
        rating: 4.7,
        category: "Web Development",
    },

    /* ── Data Science & ML ───────────────────────────────────────── */
    {
        id: 4,
        title: "Machine Learning Basics",
        instructor: "Dr. Sameer Joshi",
        progress: 52,
        status: "ongoing",
        tag: "Python · scikit-learn · NumPy",
        color: "rose",
        emoji: "🤖",
        totalLessons: 22,
        completedLessons: 11,
        enrolledOn: "2024-12-01",
        duration: "20 hrs",
        rating: 4.8,
        category: "Data Science",
    },
    {
        id: 5,
        title: "Python for Data Science",
        instructor: "Dr. Sameer Joshi",
        progress: 100,
        status: "completed",
        tag: "Python · Pandas · Matplotlib",
        color: "emerald",
        emoji: "🐍",
        totalLessons: 30,
        completedLessons: 30,
        enrolledOn: "2024-09-15",
        duration: "22 hrs",
        rating: 4.9,
        category: "Data Science",
    },
    {
        id: 6,
        title: "Deep Learning with TensorFlow",
        instructor: "Dr. Kavita Nair",
        progress: 0,
        status: "not-started",
        tag: "TensorFlow · Keras · CNNs",
        color: "violet",
        emoji: "🧠",
        totalLessons: 48,
        completedLessons: 0,
        enrolledOn: "2025-02-18",
        duration: "32 hrs",
        rating: 4.6,
        category: "Data Science",
    },

    /* ── Algorithms & CS ─────────────────────────────────────────── */
    {
        id: 7,
        title: "Data Structures & Algorithms",
        instructor: "Mr. Rahul Das",
        progress: 35,
        status: "ongoing",
        tag: "Python · Problem Solving",
        color: "amber",
        emoji: "🧩",
        totalLessons: 40,
        completedLessons: 14,
        enrolledOn: "2025-01-02",
        duration: "30 hrs",
        rating: 4.7,
        category: "Computer Science",
    },
    {
        id: 8,
        title: "System Design Interview Prep",
        instructor: "Mr. Vijay Menon",
        progress: 100,
        status: "completed",
        tag: "Architecture · Scalability",
        color: "cyan",
        emoji: "🏗️",
        totalLessons: 15,
        completedLessons: 15,
        enrolledOn: "2024-08-10",
        duration: "10 hrs",
        rating: 4.9,
        category: "Computer Science",
    },

    /* ── Cloud & DevOps ──────────────────────────────────────────── */
    {
        id: 9,
        title: "Cloud Computing & DevOps",
        instructor: "Ms. Preethi Rajan",
        progress: 10,
        status: "ongoing",
        tag: "AWS · Docker · CI/CD",
        color: "emerald",
        emoji: "☁️",
        totalLessons: 30,
        completedLessons: 3,
        enrolledOn: "2025-02-01",
        duration: "25 hrs",
        rating: 4.5,
        category: "Cloud",
    },
    {
        id: 10,
        title: "Kubernetes for Developers",
        instructor: "Ms. Preethi Rajan",
        progress: 0,
        status: "not-started",
        tag: "K8s · Helm · Microservices",
        color: "indigo",
        emoji: "⚙️",
        totalLessons: 28,
        completedLessons: 0,
        enrolledOn: "2025-02-20",
        duration: "20 hrs",
        rating: 4.6,
        category: "Cloud",
    },

    /* ── Security ────────────────────────────────────────────────── */
    {
        id: 11,
        title: "Ethical Hacking Foundations",
        instructor: "Mr. Karan Singh",
        progress: 22,
        status: "ongoing",
        tag: "Kali Linux · Pentesting",
        color: "rose",
        emoji: "🛡️",
        totalLessons: 32,
        completedLessons: 7,
        enrolledOn: "2025-01-28",
        duration: "24 hrs",
        rating: 4.7,
        category: "Cybersecurity",
    },

    /* ── Mobile ──────────────────────────────────────────────────── */
    {
        id: 12,
        title: "React Native – Zero to Hero",
        instructor: "Mr. Arjun Mehta",
        progress: 45,
        status: "ongoing",
        tag: "React Native · Expo · Navigation",
        color: "amber",
        emoji: "📱",
        totalLessons: 50,
        completedLessons: 23,
        enrolledOn: "2024-11-15",
        duration: "35 hrs",
        rating: 4.8,
        category: "Mobile",
    },
];

/* ── Helpers (used by MyCoursesPage) ── */
export const CATEGORIES = [
    "All Categories",
    "Web Development",
    "Data Science",
    "Computer Science",
    "Cloud",
    "Cybersecurity",
    "Mobile",
    "Design",
];

export const SORT_OPTIONS = [
    { value: "recent", label: "Recently Enrolled" },
    { value: "progress", label: "Progress (High → Low)" },
    { value: "title", label: "Title (A → Z)" },
    { value: "rating", label: "Rating (High → Low)" },
];
