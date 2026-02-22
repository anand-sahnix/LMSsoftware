/**
 * courseDetailData.js
 * ────────────────────
 * Provides getCourseDetail(courseId) – returns a full course object
 * including modules, lessons with statuses, instructor bio,
 * and announcements ready to render in <CourseDetailPage />.
 *
 * Lesson statuses are derived from the course's progress % so every
 * course in the catalogue works correctly without hardcoding counts.
 *
 * To swap in a real backend:
 *   export async function getCourseDetail(id) {
 *     return fetch(`/api/courses/${id}`).then(r => r.json());
 *   }
 */

import { allCourses } from "./coursesData";

/* ── Lesson type cycle ── */
const TYPE_SEQ = ["video", "video", "exercise", "video", "quiz", "reading"];
const genDur = (i) => `${8 + (i * 4) % 14}:${String((i * 11) % 60).padStart(2, "0")}`;

/* ── Module + lesson templates per course id ── */
const MODULES = {
    1: [
        { title: "HTML & CSS Foundations", lessons: ["Dev Environment Setup", "HTML Document Structure", "Semantic HTML5", "CSS Selectors & Specificity", "Flexbox Layout", "CSS Grid", "Responsive Design"] },
        { title: "JavaScript Essentials", lessons: ["Variables, Types & Operators", "Functions & Scope", "Arrays & Objects", "DOM Manipulation", "Events & Listeners", "Async JS & Promises", "ES6+ Syntax"] },
        { title: "React.js Deep Dive", lessons: ["JSX & Components", "Props & Children", "useState", "useEffect", "Context API", "Custom Hooks", "React Router", "useMemo & useCallback"] },
        { title: "Node.js & Express API", lessons: ["Node Event Loop", "Express Routing", "Middleware", "REST API Design", "JWT Authentication", "File Uploads", "Rate Limiting"] },
        { title: "MongoDB & Deployment", lessons: ["MongoDB Atlas Setup", "Mongoose Models", "CRUD Operations", "Aggregation", "Deploying on Render", "Env Variables & CI/CD"] },
    ],
    2: [
        { title: "Design Thinking", lessons: ["UX vs UI Basics", "Design Thinking Process", "User Research", "User Personas", "Empathy Mapping"] },
        { title: "Wireframing & Prototypes", lessons: ["Low-Fidelity Wireframes", "Mid-Fidelity Wireframes", "Prototypes in Figma", "User Flow Diagrams"] },
        { title: "Design Systems", lessons: ["Design Tokens", "Component Libraries", "Auto-Layout", "Typography & Colour", "Responsive Components"] },
        { title: "Testing & Delivery", lessons: ["Usability Testing", "Analysing Feedback", "Iterating Designs", "Dev Handoff"] },
    ],
    3: [
        { title: "TS Foundations Refresher", lessons: ["TS vs JS", "Static Typing", "Interfaces & Types", "Enums & Tuples", "Type Guards"] },
        { title: "Generics & Advanced Types", lessons: ["Generic Functions", "Conditional Types", "Mapped Types", "Utility Types", "Template Literal Types", "Infer Keyword"] },
        { title: "Patterns & Tooling", lessons: ["TS with React", "TS with Node.js", "Declaration Files", "tsconfig Deep Dive", "Strict Mode & ESLint", "Migrating JS to TS"] },
    ],
    4: [
        { title: "Math & Stats for ML", lessons: ["Linear Algebra", "Probability & Stats", "Calculus for GD", "Data Distributions"] },
        { title: "Python & NumPy", lessons: ["Environment Setup", "NumPy Arrays", "Pandas DataFrames", "Data Cleaning", "Exploratory Analysis"] },
        { title: "Supervised Learning", lessons: ["Linear Regression", "Logistic Regression", "Decision Trees", "SVMs", "Model Evaluation", "Cross-Validation"] },
        { title: "Unsupervised & Deployment", lessons: ["K-Means Clustering", "PCA", "Model Ensembling", "Hyperparameter Tuning", "Deploying ML Models"] },
    ],
    5: [
        { title: "Python Fundamentals", lessons: ["Python Setup", "Data Types & Control Flow", "Functions & Modules", "File I/O & Errors"] },
        { title: "NumPy & Pandas Mastery", lessons: ["NumPy Deep Dive", "Broadcasting", "Pandas Series", "Data Wrangling", "GroupBy & Pivot", "Missing Data"] },
        { title: "Data Visualisation", lessons: ["Matplotlib", "Seaborn", "Plotly", "Streamlit Dashboards", "Storytelling with Data"] },
        { title: "Analysis & Capstone", lessons: ["Hypothesis Testing", "Correlation", "Regression Analysis", "Capstone Project", "Portfolio Presentation"] },
    ],
    6: [
        { title: "Neural Network Basics", lessons: ["The Perceptron", "Activation Functions", "Forward & Backprop", "Loss Functions", "NNs with Keras"] },
        { title: "Training Deep Models", lessons: ["Data Augmentation", "Batch Normalisation", "Dropout", "Learning Rate Scheduling", "Transfer Learning", "Checkpointing"] },
        { title: "CNNs", lessons: ["CNN Architecture", "Convolution & Pooling", "VGG & ResNet", "Object Detection", "Image Segmentation", "Fine-Tuning"] },
        { title: "NLP & Deployment", lessons: ["Text Preprocessing", "Word Embeddings", "RNNs & LSTMs", "Transformers", "TF Serving", "Capstone"] },
    ],
    7: [
        { title: "Arrays, Strings & Hashing", lessons: ["Array Traversal", "Two Pointers", "Sliding Window", "Hash Maps", "Anagram Problems"] },
        { title: "Linked Lists & Stacks", lessons: ["Singly & Doubly Lists", "Reversing Lists", "Stack Implementation", "Queue & Deque", "Monotonic Stack"] },
        { title: "Trees & Graphs", lessons: ["Binary Trees & BST", "Tree Traversal", "Heaps", "Graph Representation", "BFS & DFS", "Union Find", "Dijkstra"] },
        { title: "Dynamic Programming", lessons: ["Memoisation vs Tabulation", "1D DP Patterns", "2D DP", "Knapsack", "LCS & LIS", "DP on Trees"] },
        { title: "Advanced Algorithms", lessons: ["Greedy", "Backtracking", "Divide & Conquer", "Sorting Deep Dive", "Bit Manipulation", "LeetCode Hard Practice"] },
    ],
    8: [
        { title: "System Design Basics", lessons: ["How the Internet Works", "Client-Server Architecture", "REST vs GraphQL", "Latency & Availability", "CAP Theorem"] },
        { title: "Scalability Patterns", lessons: ["Horizontal Scaling", "Load Balancers", "Caching Strategies", "CDN", "Message Queues"] },
        { title: "Databases at Scale", lessons: ["SQL vs NoSQL", "Database Indexing", "Sharding & Replication", "Consistent Hashing", "Design: URL Shortener"] },
    ],
    9: [
        { title: "Cloud & AWS Fundamentals", lessons: ["IaaS/PaaS/SaaS", "EC2, S3 & VPC", "IAM & Security", "AWS CLI & SDK", "Serverless with Lambda"] },
        { title: "Docker Containers", lessons: ["Docker Architecture", "Writing Dockerfiles", "Docker Compose", "Container Networking", "Docker in CI", "Image Optimisation"] },
        { title: "Kubernetes Fundamentals", lessons: ["K8s Architecture", "Pods & Deployments", "ConfigMaps & Secrets", "Ingress", "Auto-Scaling"] },
        { title: "CI/CD & Observability", lessons: ["GitHub Actions", "Jenkins vs CircleCI", "Terraform Basics", "Prometheus & Grafana", "Log Management", "Incident Response"] },
    ],
    10: [
        { title: "K8s Core Concepts", lessons: ["What is Kubernetes?", "K8s Architecture", "Pods & ReplicaSets", "Deployments & Rollouts", "Services & DNS", "Namespaces"] },
        { title: "Workloads & Networking", lessons: ["StatefulSets & DaemonSets", "Persistent Volumes", "Network Policies", "Ingress & TLS", "Service Mesh Overview"] },
        { title: "Helm & Packaging", lessons: ["Helm Basics", "Writing a Chart", "Chart Dependencies", "Helm Repos", "Helmfile"] },
        { title: "Production & Security", lessons: ["RBAC & Pod Security", "Resource Limits", "HPA & Autoscaler", "Monitoring", "Disaster Recovery", "CKA Exam Tips"] },
    ],
    11: [
        { title: "Networking & Security", lessons: ["TCP/IP & OSI Model", "DNS, HTTP & HTTPS", "Firewalls & IDS", "Cryptography", "OWASP Framework"] },
        { title: "Reconnaissance & OSINT", lessons: ["Passive Recon", "OSINT Tools", "Nmap Scanning", "DNS Enumeration", "Footprinting"] },
        { title: "Exploitation Techniques", lessons: ["Metasploit", "Buffer Overflow", "Social Engineering", "Password Attacks", "Post-Exploitation"] },
        { title: "Web App Security", lessons: ["SQL Injection", "XSS & CSRF", "Broken Auth", "SSRF & Path Traversal", "Burp Suite", "CTF Practice"] },
    ],
    12: [
        { title: "RN Setup & Core Concepts", lessons: ["Expo vs CLI", "Project Structure", "Core Components", "StyleSheet & Flexbox", "Touchables & Gestures", "Platform Code"] },
        { title: "Navigation & Routing", lessons: ["React Navigation", "Stack Navigator", "Tab Navigator", "Drawer Navigator", "Nested Navigation", "Deep Linking"] },
        { title: "State & APIs", lessons: ["useState & Context", "Redux Toolkit", "Async Storage", "Remote Data Fetching", "React Query", "Offline Support"] },
        { title: "Native Features & Launch", lessons: ["Camera & Images", "Push Notifications", "Maps & Location", "Icons & Splash", "Build iOS & Android", "App Store Publishing"] },
    ],
};

/* ── Course meta per id ── */
const META = {
    1: { description: "Master the complete web stack — from HTML foundations through to React frontends, Node.js APIs and MongoDB databases. Build and deploy three full-stack projects.", level: "Intermediate", certificate: true },
    2: { description: "Learn the full UX/UI design process from empathy mapping to Figma prototypes and developer handoff. Build a complete design system for a real app.", level: "Beginner", certificate: true },
    3: { description: "Level up from basic TypeScript to advanced generics, conditional types and large-scale architectural patterns used in production codebases.", level: "Advanced", certificate: true },
    4: { description: "Go from zero to building and deploying real ML models. Covers the maths, Python tooling, supervised and unsupervised learning algorithms.", level: "Intermediate", certificate: true },
    5: { description: "Become proficient in Python for data work — NumPy, Pandas, visualisation, and statistical analysis — through hands-on projects with real datasets.", level: "Beginner", certificate: true },
    6: { description: "Build deep learning models with TensorFlow and Keras. Covers CNNs, transfer learning, NLP with Transformers, and cloud deployment.", level: "Advanced", certificate: true },
    7: { description: "Crack coding interviews with confidence. Covers every major data structure and algorithm pattern with 100+ LeetCode-style problems solved step by step.", level: "Intermediate", certificate: false },
    8: { description: "Learn to design scalable distributed systems. Covers load balancers, caching, databases, message queues, and classic system design interview questions.", level: "Advanced", certificate: true },
    9: { description: "Go from cloud novice to DevOps practitioner — AWS, Docker, Kubernetes, Terraform and full CI/CD pipelines. Hands-on labs in every module.", level: "Intermediate", certificate: true },
    10: { description: "Master Kubernetes end-to-end: core workloads, Helm charts, RBAC, auto-scaling and production-grade observability. Prep for the CKA exam.", level: "Advanced", certificate: true },
    11: { description: "Learn ethical hacking the right way — networking fundamentals, OSINT, Metasploit, web vulnerabilities, and Burp Suite. Legal, lab-based practice only.", level: "Intermediate", certificate: false },
    12: { description: "Build production-ready iOS and Android apps with React Native and Expo. Covers navigation, state management, native APIs, and app store publishing.", level: "Intermediate", certificate: true },
};

/* ── Instructor details ── */
const INSTRUCTORS = {
    "Mr. Arjun Mehta": { initials: "AM", title: "Senior Full-Stack Engineer", rating: 4.8, students: 12400, courses: 8, bio: "10+ years building web products at scale. Ex-Razorpay. Passionate about making complex concepts click." },
    "Ms. Nisha Kapoor": { initials: "NK", title: "Lead UX Designer", rating: 4.9, students: 8200, courses: 5, bio: "Design lead with experience at Swiggy and Intuit. Advocates for inclusive, accessible design." },
    "Ms. Priya Sharma": { initials: "PS", title: "TypeScript & React Expert", rating: 4.7, students: 6500, courses: 4, bio: "Core contributor to several open-source TS projects. Loves type-safe architecture." },
    "Dr. Sameer Joshi": { initials: "SJ", title: "ML Research Scientist", rating: 4.8, students: 15300, courses: 6, bio: "PhD in ML from IIT Bombay. Published researcher. Simplifies complex algorithms beautifully." },
    "Dr. Kavita Nair": { initials: "KN", title: "Deep Learning Specialist", rating: 4.6, students: 7800, courses: 3, bio: "Researcher at TIFR with 50+ publications. Specialises in computer vision and NLP." },
    "Mr. Rahul Das": { initials: "RD", title: "Competitive Programming Coach", rating: 4.7, students: 18200, courses: 7, bio: "ICPC World Finalist. Solved 2000+ LeetCode problems. Coaches top engineering students." },
    "Mr. Vijay Menon": { initials: "VM", title: "Staff Engineer @ Flipkart", rating: 4.9, students: 9600, courses: 4, bio: "Designs systems handling millions of RPM daily. Top-rated system design instructor." },
    "Ms. Preethi Rajan": { initials: "PR", title: "DevOps & Cloud Architect", rating: 4.5, students: 11100, courses: 6, bio: "AWS Certified Solutions Architect (Pro). Built cloud infra at PhonePe and Ola." },
    "Mr. Karan Singh": { initials: "KS", title: "Cybersecurity Consultant", rating: 4.7, students: 5400, courses: 3, bio: "CEH certified. Red-team consultant. Runs CTF challenges and bug-bounty workshops." },
};

/* ── Announcements per course (2 per course) ── */
const ANNOUNCEMENTS = {
    1: [{ id: 1, date: "Feb 20", title: "New quiz: React Hooks", body: "A new 10-question quiz on useEffect and custom hooks has been added to Module 3." }, { id: 2, date: "Feb 15", title: "Live session Feb 28", body: "Join Arjun for a live code-along building a full authentication flow. 6 PM IST." }],
    2: [{ id: 1, date: "Feb 18", title: "Figma template shared", body: "The complete design system template referenced in Module 3 is now available in Resources." }, { id: 2, date: "Feb 12", title: "Congratulations! 🎉", body: "Over 500 students have completed this course this month. Certificate delivery in 48 hrs." }],
    3: [{ id: 1, date: "Feb 21", title: "TS 5.4 release notes", body: "Module 2 has been updated to cover the new Infer and NoInfer utility types from TS 5.4." }, { id: 2, date: "Feb 10", title: "First lesson unlocked", body: "Your journey starts now! Dive into the Foundations module at your own pace." }],
    4: [{ id: 1, date: "Feb 19", title: "Kaggle challenge added", body: "A bonus Kaggle competition exercise has been added to Module 3 to practice model evaluation." }, { id: 2, date: "Feb 08", title: "Office hours: Feb 25", body: "Sameer is holding a live Q&A on Supervised Learning this Friday at 5 PM IST." }],
    5: [{ id: 1, date: "Feb 14", title: "Dataset updated", body: "The capstone dataset in Module 4 has been refreshed with 2025 real-world data." }, { id: 2, date: "Jan 30", title: "Certificate ready!", body: "All completers: your verified certificate is ready to download from your profile." }],
    6: [{ id: 1, date: "Feb 22", title: "GPU lab access", body: "Free GPU compute credits (via Colab Pro) are now available for students in Module 3+." }, { id: 2, date: "Feb 11", title: "Welcome!", body: "Glad to have you enrolled. Join the Discord community to connect with 2000+ peers." }],
    7: [{ id: 1, date: "Feb 20", title: "LeetCode contest", body: "Weekly contest link and editorial for this week's problems is pinned in the Q&A section." }, { id: 2, date: "Feb 13", title: "Mock interview session", body: "Rahul will run 1:1 mock DSA interviews for top performers — apply in the community tab." }],
    8: [{ id: 1, date: "Feb 17", title: "New case study: Zomato", body: "A 'Design Zomato's feed' case study has been added as a bonus lesson in Module 2." }, { id: 2, date: "Feb 01", title: "Cert ready", body: "Congratulations on completing System Design! Your certificate has been issued." }],
    9: [{ id: 1, date: "Feb 21", title: "AWS Free Tier labs", body: "Step-by-step lab guides for EC2 and S3 have been added to Module 1. Free tier eligible." }, { id: 2, date: "Feb 09", title: "Welcome to DevOps!", body: "Join the #cloud-devops Discord channel for peer support and infra tips." }],
    10: [{ id: 1, date: "Feb 22", title: "CKA mock exam added", body: "A timed 20-question CKA mock exam has been added to Module 4 to prep for the real thing." }, { id: 2, date: "Feb 18", title: "First lesson unlocked!", body: "Your Kubernetes journey begins. Check out the recommended reading list in Resources." }],
    11: [{ id: 1, date: "Feb 20", title: "New CTF challenge", body: "A TryHackMe room aligned with Module 4's web security content is now linked in Resources." }, { id: 2, date: "Feb 12", title: "Lab environment", body: "Your Kali Linux lab VM is ready. Setup guide is pinned in Module 1 announcements." }],
    12: [{ id: 1, date: "Feb 19", title: "Expo SDK 51 update", body: "Module 1 videos have been updated for Expo SDK 51 and the new Expo Router v3 API." }, { id: 2, date: "Feb 07", title: "Android lab fix", body: "The Android emulator setup guide has been updated for macOS Sonoma and Windows 11." }],
};

/* ── Build modules with live lesson statuses ── */
function buildModules(course, templates) {
    const { progress, status } = course;
    const totalTemplateLessons = templates.reduce((s, t) => s + t.lessons.length, 0);
    const completedCount = status === "completed"
        ? totalTemplateLessons
        : Math.round(totalTemplateLessons * progress / 100);

    let cursor = 0; // global lesson index

    return templates.map((tpl, mi) => {
        const len = tpl.lessons.length;
        const modDone = Math.max(0, Math.min(completedCount - cursor, len));
        const isComplete = modDone === len;
        const isProgress = modDone > 0 && !isComplete;

        const lessons = tpl.lessons.map((title, li) => {
            const gi = cursor + li; // global index
            let lessonStatus;
            if (gi < completedCount) lessonStatus = "completed";
            else if (gi === completedCount && status === "ongoing") lessonStatus = "current";
            else if (gi === 0 && status === "not-started") lessonStatus = "available";
            else lessonStatus = "locked";

            return {
                id: gi + 1,
                title,
                type: TYPE_SEQ[gi % TYPE_SEQ.length],
                duration: genDur(gi),
                status: lessonStatus,
            };
        });

        cursor += len;

        return {
            id: mi + 1,
            title: tpl.title,
            lessonsCount: len,
            completedCount: modDone,
            isCompleted: isComplete,
            isInProgress: isProgress,
            lessons,
        };
    });
}

/* ── Public API ── */
export function getCourseDetail(courseId) {
    const base = allCourses.find((c) => c.id === courseId);
    if (!base) return null;

    const templates = MODULES[courseId] ?? [];
    const meta = META[courseId] ?? { description: "", level: "Beginner", certificate: false };
    const instructorEx = INSTRUCTORS[base.instructor] ?? {};
    const announcements = ANNOUNCEMENTS[courseId] ?? [];

    const modules = buildModules(base, templates);
    const totalLessons = modules.reduce((s, m) => s + m.lessonsCount, 0);
    const doneLessons = modules.reduce((s, m) => s + m.completedCount, 0);

    return {
        ...base,
        ...meta,
        instructor: { name: base.instructor, ...instructorEx },
        announcements,
        modules,
        totalLessons,
        doneLessons,
    };
}
