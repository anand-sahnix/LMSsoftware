/**
 * CertificateTemplate.jsx
 * ────────────────────────
 * The actual certificate document rendered with 100% inline styles
 * (no Tailwind) so html2canvas captures it correctly regardless of
 * the user's dark/light theme preference.
 *
 * Fixed dimensions: 900 × 636 px  ≈  A4 landscape at 96 dpi.
 *
 * cert = {
 *   studentName, courseName, instructorName,
 *   category, level, completionDate, certId
 * }
 */

import React from "react";

const s = {               // shorthand style atoms
    sans: "system-ui, -apple-system, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    gold: "#b8960c",
    navy: "#0f172a",
    indigo: "#3730a3",
    muted: "#64748b",
    faint: "#94a3b8",
};

const CertificateTemplate = React.forwardRef(function CertificateTemplate({ cert }, ref) {
    return (
        <div
            ref={ref}
            style={{
                width: 900, height: 636,
                backgroundColor: "#fefefe",
                fontFamily: s.serif,
                position: "relative",
                boxSizing: "border-box",
                /* Double gold border via box-shadow */
                border: `3px solid ${s.gold}`,
                boxShadow: `inset 0 0 0 8px #fefefe, inset 0 0 0 10.5px ${s.gold}`,
                padding: "28px 46px 22px",
                display: "flex", flexDirection: "column", alignItems: "center",
                overflow: "hidden",
            }}
        >
            {/* ── Corner diamond ornaments ── */}
            {[
                { top: 16, left: 16 },
                { top: 16, right: 16 },
                { bottom: 16, left: 16 },
                { bottom: 16, right: 16 },
            ].map((pos, i) => (
                <div key={i} style={{
                    position: "absolute", ...pos,
                    width: 22, height: 22,
                    background: `linear-gradient(135deg, #f59e0b, ${s.gold})`,
                    clipPath: "polygon(50% 0%,100% 50%,50% 100%,0% 50%)",
                    opacity: 0.75,
                }} />
            ))}

            {/* ── Watermark ── */}
            <div style={{
                position: "absolute", top: "50%", left: "50%",
                transform: "translate(-50%,-50%) rotate(-18deg)",
                fontSize: 200, opacity: 0.025, pointerEvents: "none", lineHeight: 1,
            }}>🎓</div>

            {/* ── EduVerse Logo ── */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <div style={{
                    width: 34, height: 34, borderRadius: 8,
                    background: "linear-gradient(135deg,#4f46e5,#7c3aed)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 4px 12px rgba(79,70,229,0.3)",
                }}>
                    <span style={{ fontSize: 18, lineHeight: 1 }}>⚡</span>
                </div>
                <div>
                    <p style={{ margin: 0, fontFamily: s.sans, fontSize: 15, fontWeight: 900, color: s.navy, letterSpacing: -0.4 }}>EduVerse</p>
                    <p style={{ margin: 0, fontFamily: s.sans, fontSize: 9, color: s.faint, letterSpacing: 2, textTransform: "uppercase" }}>Learning Platform</p>
                </div>
            </div>

            {/* ── Gradient rule ── */}
            <div style={{
                width: "78%", height: 2, borderRadius: 2, marginBottom: 10,
                background: `linear-gradient(90deg, transparent, ${s.gold} 20%, #4f46e5 50%, ${s.gold} 80%, transparent)`,
            }} />

            {/* ── Main heading ── */}
            <h1 style={{
                margin: "0 0 4px", fontFamily: s.sans,
                fontSize: 22, fontWeight: 900, letterSpacing: 5,
                color: s.navy, textTransform: "uppercase",
            }}>Certificate of Completion</h1>

            <p style={{ margin: "0 0 10px", fontFamily: s.sans, fontSize: 12, color: s.muted, fontStyle: "italic" }}>
                This is to proudly certify that
            </p>

            {/* ── Student Name ── */}
            <p style={{
                margin: "0 0 6px", fontFamily: s.serif,
                fontSize: 36, fontWeight: 700,
                color: s.indigo, letterSpacing: 1.5,
                textShadow: "0 1px 3px rgba(55,48,163,0.12)",
            }}>{cert.studentName}</p>

            <p style={{ margin: "0 0 7px", fontFamily: s.sans, fontSize: 12, color: s.muted }}>
                has successfully completed the course:
            </p>

            {/* ── Course Name ── */}
            <p style={{
                margin: "0 0 6px", maxWidth: 680, textAlign: "center",
                fontFamily: s.sans, fontSize: 18, fontWeight: 800, color: s.navy,
            }}>{cert.courseName}</p>

            {/* ── Meta row ── */}
            <div style={{ display: "flex", gap: 10, marginBottom: 12, fontFamily: s.sans, fontSize: 11, color: s.faint }}>
                <span>Instructed by <b style={{ color: "#475569" }}>{cert.instructorName}</b></span>
                <span>·</span><span>{cert.category}</span>
                <span>·</span><span>{cert.level}</span>
            </div>

            {/* ── Divider ── */}
            <div style={{ width: "90%", height: 1, background: "#e2e8f0", margin: "0 0 14px" }} />

            {/* ── Footer: date | seal | signatures ── */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", width: "100%" }}>

                {/* Left — date + cert ID */}
                <div style={{ fontFamily: s.sans }}>
                    <p style={{ margin: "0 0 3px", fontSize: 9, color: s.faint, textTransform: "uppercase", letterSpacing: 1 }}>Completion Date</p>
                    <p style={{ margin: "0 0 10px", fontSize: 14, fontWeight: 700, color: s.navy }}>{cert.completionDate}</p>
                    <p style={{ margin: 0, fontSize: 9, color: "#cbd5e1", fontFamily: "monospace" }}>ID: {cert.certId}</p>
                </div>

                {/* Centre — golden seal */}
                <div style={{
                    width: 82, height: 82, borderRadius: "50%",
                    border: `3px solid ${s.gold}`,
                    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                    background: "radial-gradient(circle,#fffbeb 40%,#fef3c7 100%)",
                    boxShadow: `0 2px 14px rgba(184,150,12,0.28)`,
                }}>
                    <span style={{ fontSize: 28, lineHeight: 1 }}>🏆</span>
                    <span style={{ fontFamily: s.sans, fontSize: 7, fontWeight: 900, color: "#92400e", letterSpacing: 1.5, textTransform: "uppercase" }}>Certified</span>
                </div>

                {/* Right — two signatures */}
                <div style={{ textAlign: "right", fontFamily: s.sans }}>
                    {[
                        { name: cert.instructorName, role: "Course Instructor" },
                        { name: "Dr. Ananya Krishnan", role: "Director, EduVerse" },
                    ].map(({ name, role }, i) => (
                        <div key={i} style={{ marginBottom: i === 0 ? 14 : 0 }}>
                            <div style={{ width: 140, height: 1, background: "#94a3b8", marginLeft: "auto", marginBottom: 4 }} />
                            <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: s.navy }}>{name}</p>
                            <p style={{ margin: 0, fontSize: 10, color: s.muted }}>{role}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
});

export default CertificateTemplate;
