"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import {
  TrophyIcon,
  MedalIcon,
  ClipboardIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "../components/Icons";
import {
  linkedInPosts,
  LINKEDIN_COMPANY_URL,
  PostCategory,
} from "./linkedinPosts";

/* ─── Inline Special Icons ─── */
function GlobeIcon({ size = 20, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function DownloadIcon({ size = 18, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function PlayCircleIcon({ size = 20, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polygon points="10 8 16 12 10 16 10 8" fill={color} />
    </svg>
  );
}

function ZoomInIcon({ size = 16, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <line x1="11" y1="8" x2="11" y2="14" />
      <line x1="8" y1="11" x2="14" y2="11" />
    </svg>
  );
}

function CloseIcon({ size = 24, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function LinkedInIcon({ size = 18, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function ExternalLinkIcon({ size = 14, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function ChevronLeftIcon({ size = 20, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function ChevronRightIcon({ size = 20, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

interface LightboxState {
  items: { src: string; caption: string }[];
  index: number;
}

const filterCategories: ("All" | PostCategory)[] = [
  "All",
  "Awards & Expos",
  "Product Launches",
  "Industry & Events",
];

export default function AchievementsPage() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [activeCategory, setActiveCategory] = useState<"All" | PostCategory>("All");
  const [expandedPosts, setExpandedPosts] = useState<Record<string, boolean>>({});

  const openLightbox = (items: { src: string; caption: string }[], index = 0) => {
    setLightbox({ items, index });
  };

  const navigateLightbox = useCallback((direction: -1 | 1) => {
    setLightbox((prev) => {
      if (!prev || prev.items.length <= 1) return prev;
      const nextIndex = (prev.index + direction + prev.items.length) % prev.items.length;
      return { ...prev, index: nextIndex };
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null);
      } else if (e.key === "ArrowLeft") {
        navigateLightbox(-1);
      } else if (e.key === "ArrowRight") {
        navigateLightbox(1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigateLightbox]);

  const toggleExpanded = (id: string) => {
    setExpandedPosts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const tataSecImages = [
    { src: "/linkedin/tata-sec-2026-1.jpg", caption: "Tata Young Innovator Winner — Tata Social Enterprise Challenge 2026" },
    { src: "/linkedin/tata-sec-2026-2.jpg", caption: "AsPER Team Representing IQ & INNOVATION & IEM Kolkata" },
    { src: "/linkedin/tata-sec-2026-3.jpg", caption: "Tata & IIM Calcutta Innovation Park Recognition" },
    { src: "/linkedin/tata-sec-2026-4.jpg", caption: "₹20,000 Tata Young Innovator Award Moment" },
  ];

  const conclaveImages = [
    { src: "/asper-exposure-1.jpeg", caption: "CSIR Conclave Presentation — Prototype Demonstration" },
    { src: "/asper-exposure-2.jpeg", caption: "Live Hardware Demonstration to Industry Experts" },
    { src: "/asper-exposure-3.jpeg", caption: "Scientific Panel & Technical Discussion" },
  ];

  const contracts = [
    {
      partner: "Smart Utility Pilot Initiative",
      type: "Pilot Deployment",
      description:
        "Smart meter deployment pilot across residential and commercial sub-grids with centralized telemetry monitoring.",
      status: "In Progress",
    },
    {
      partner: "Agricultural Research Consortium",
      type: "R&D Collaboration",
      description:
        "Joint research on automated drone-based multispectral yield assessment and precision pesticide spray algorithms.",
      status: "Active",
    },
    {
      partner: "Regional Utility & Water Management",
      type: "Pilot Deployment",
      description:
        "Implementation of autonomous water-body quality monitoring stations using the ARGUS aquatic robot series.",
      status: "In Progress",
    },
  ];

  const filteredPosts =
    activeCategory === "All"
      ? linkedInPosts
      : linkedInPosts.filter((p) => p.category === activeCategory);

  const activeLightboxItem = lightbox ? lightbox.items[lightbox.index] : null;

  return (
    <div style={{ minHeight: "80vh", width: "100%" }}>
      {/* ═══ Image Expansion Lightbox Modal ═══ */}
      {lightbox && activeLightboxItem && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(10, 26, 47, 0.88)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            zIndex: 9999,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            animation: "fadeIn 0.25s ease-out",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              maxWidth: "92vw",
              maxHeight: "88vh",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              background: "var(--surface)",
              border: "2px solid var(--foreground)",
              borderRadius: "16px",
              boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
              overflow: "hidden",
            }}
          >
            {/* Top Bar with Title and Close Button */}
            <div
              style={{
                width: "100%",
                padding: "12px 20px",
                background: "var(--surface-alt)",
                borderBottom: "1.5px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
              }}
            >
              <span
                style={{
                  fontSize: "0.92rem",
                  fontWeight: 700,
                  color: "var(--foreground)",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                {activeLightboxItem.caption}
                {lightbox.items.length > 1 && (
                  <span style={{ color: "var(--primary)", marginLeft: 10, fontSize: "0.82rem" }}>
                    ({lightbox.index + 1} / {lightbox.items.length})
                  </span>
                )}
              </span>
              <button
                onClick={() => setLightbox(null)}
                aria-label="Close modal"
                style={{
                  background: "var(--surface)",
                  border: "1.5px solid var(--foreground)",
                  borderRadius: "8px",
                  cursor: "pointer",
                  padding: "6px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--foreground)",
                  transition: "var(--transition)",
                }}
              >
                <CloseIcon size={20} />
              </button>
            </div>

            {/* Expanded Image Container */}
            <div
              style={{
                position: "relative",
                width: "min(86vw, 900px)",
                height: "min(74vh, 650px)",
                background: "#000000",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Image
                src={activeLightboxItem.src}
                alt={activeLightboxItem.caption}
                fill
                style={{ objectFit: "contain" }}
                sizes="90vw"
                priority
              />

              {lightbox.items.length > 1 && (
                <>
                  <button
                    onClick={() => navigateLightbox(-1)}
                    aria-label="Previous image"
                    style={{
                      position: "absolute",
                      left: 14,
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "rgba(255, 255, 255, 0.92)",
                      color: "var(--foreground)",
                      border: "2px solid var(--foreground)",
                      borderRadius: "50%",
                      width: 42,
                      height: 42,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      boxShadow: "var(--shadow-brutal-sm)",
                      zIndex: 5,
                    }}
                  >
                    <ChevronLeftIcon size={20} />
                  </button>
                  <button
                    onClick={() => navigateLightbox(1)}
                    aria-label="Next image"
                    style={{
                      position: "absolute",
                      right: 14,
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "rgba(255, 255, 255, 0.92)",
                      color: "var(--foreground)",
                      border: "2px solid var(--foreground)",
                      borderRadius: "50%",
                      width: 42,
                      height: 42,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      boxShadow: "var(--shadow-brutal-sm)",
                      zIndex: 5,
                    }}
                  >
                    <ChevronRightIcon size={20} />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ═══ Hero ═══ */}
      <section
        className="dot-pattern hero-section"
        style={{
          padding: "60px 20px 48px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 780, margin: "0 auto" }}>
          <div className="badge animate-fade-in" style={{ display: "inline-flex", margin: "0 auto" }}>
            <TrophyIcon size={16} color="var(--primary)" />
            <span>Proven Track Record &amp; Live Updates</span>
          </div>
          <h1
            className="animate-fade-in-up"
            style={{
              fontSize: "clamp(2rem, 5.5vw, 3.4rem)",
              marginTop: 18,
              lineHeight: 1.15,
            }}
          >
            Milestones, <span className="gradient-text">Achievements</span> &amp; Updates
          </h1>
          <p
            className="animate-fade-in-up delay-100"
            style={{
              color: "var(--text-secondary)",
              fontSize: "clamp(0.95rem, 2.5vw, 1.15rem)",
              marginTop: 16,
              lineHeight: 1.65,
              maxWidth: 640,
              margin: "16px auto 0",
            }}
          >
            National and international recognitions, competitive victories, product launches, scientific conclaves, and official company updates from our LinkedIn feed.
          </p>
          <div
            className="animate-fade-in-up delay-200"
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 12,
              flexWrap: "wrap",
              marginTop: 24,
            }}
          >
            <a href="#linkedin-updates" className="btn-primary" style={{ padding: "10px 20px", fontSize: "0.88rem", minHeight: 42 }}>
              <LinkedInIcon size={17} color="#ffffff" />
              <span>All LinkedIn Updates ({linkedInPosts.length})</span>
            </a>
            <a
              href={LINKEDIN_COMPANY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: "10px 20px", fontSize: "0.88rem", minHeight: 42 }}
            >
              <span>Visit Official LinkedIn</span>
              <ExternalLinkIcon size={15} />
            </a>
          </div>
        </div>
      </section>

      <section className="section-wrapper" style={{ paddingTop: 10 }}>
        {/* ═══ Section 1: Major Honors Showcase ═══ */}
        <div style={{ marginBottom: 72 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: "var(--primary)",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "2px solid var(--foreground)",
                boxShadow: "var(--shadow-brutal-sm)",
              }}
            >
              <TrophyIcon size={22} color="#ffffff" />
            </div>
            <div>
              <h2 style={{ fontSize: "clamp(1.3rem, 3.5vw, 1.75rem)", fontWeight: 700, lineHeight: 1.2 }}>
                Major Honors &amp; Competitive Victories
              </h2>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: 2 }}>
                Key recognitions won on national and global stages (Click any photo to expand)
              </p>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {/* 1. Tata Young Innovator — Tata Social Enterprise Challenge 2026 */}
            <div
              className="card-brutal animate-fade-in-up"
              style={{
                padding: 0,
                overflow: "hidden",
                background: "var(--surface)",
              }}
            >
              <div style={{ height: 6, background: "linear-gradient(90deg, #7c3aed, #d97706)" }} />
              <div style={{ padding: "28px 24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
                      <span
                        style={{
                          background: "#7c3aed",
                          color: "#ffffff",
                          padding: "4px 12px",
                          borderRadius: 999,
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          fontFamily: "'Space Grotesk', sans-serif",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          border: "1.5px solid var(--foreground)",
                        }}
                      >
                        <TrophyIcon size={14} color="#ffffff" />
                        National Winner
                      </span>
                      <span className="badge" style={{ fontSize: "0.75rem", padding: "4px 10px" }}>
                        Product: AsPER
                      </span>
                      <span className="badge" style={{ fontSize: "0.75rem", padding: "4px 10px", color: "#b45309", borderColor: "#fcd34d", background: "#fffbeb" }}>
                        ₹20,000 Award
                      </span>
                    </div>
                    <h3 style={{ fontSize: "clamp(1.2rem, 3vw, 1.55rem)", fontWeight: 700 }}>
                      Tata Young Innovator Winner — Tata Social Enterprise Challenge 2026
                    </h3>
                  </div>
                  <span
                    style={{
                      background: "var(--surface-alt)",
                      border: "1px solid var(--border)",
                      padding: "6px 14px",
                      borderRadius: 8,
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "var(--text-secondary)",
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    Tata &amp; IIM Calcutta Innovation Park
                  </span>
                </div>

                <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.7, marginBottom: 20, maxWidth: 900 }}>
                  <strong>AsPER</strong> from <strong>IQ &amp; INNOVATION</strong> was crowned the <strong>Winner in the Young Innovators category</strong> at the <strong>Tata Social Enterprise Challenge 2026</strong>, a joint national initiative of <strong>Tata</strong> and <strong>IIM Calcutta Innovation Park</strong>, bringing home the national title and a <strong>₹20,000 Tata Young Innovator award</strong>. Team: Punarbosu Panja (Team Lead), Ahana Halder, and Tapas Dutta.
                </p>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 210px), 1fr))",
                    gap: 14,
                  }}
                >
                  {tataSecImages.map((img, idx) => (
                    <div
                      key={img.src}
                      onClick={() => openLightbox(tataSecImages, idx)}
                      className="clickable-photo"
                      style={{
                        borderRadius: 12,
                        overflow: "hidden",
                        border: "2px solid var(--foreground)",
                        boxShadow: "var(--shadow-brutal-sm)",
                        background: "var(--surface-alt)",
                        cursor: "pointer",
                        transition: "var(--transition)",
                        position: "relative",
                        height: 200,
                      }}
                    >
                      <Image
                        src={img.src}
                        alt={img.caption}
                        fill
                        style={{ objectFit: "cover" }}
                        sizes="(max-width: 768px) 100vw, 280px"
                      />
                      <div
                        style={{
                          position: "absolute",
                          bottom: 8,
                          right: 8,
                          background: "rgba(10, 26, 47, 0.85)",
                          color: "white",
                          padding: "4px 8px",
                          borderRadius: 6,
                          fontSize: "0.7rem",
                          fontWeight: 600,
                          display: "flex",
                          alignItems: "center",
                          gap: 4,
                          backdropFilter: "blur(4px)",
                        }}
                      >
                        <ZoomInIcon size={12} /> Expand
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 2. Bengal E-Summit 2026 - Triple Podium */}
            <div
              className="card-brutal animate-fade-in-up"
              style={{
                padding: 0,
                overflow: "hidden",
                background: "var(--surface)",
              }}
            >
              <div style={{ height: 6, background: "linear-gradient(90deg, #d97706, #f59e0b)" }} />
              <div style={{ padding: "28px 24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
                      <span
                        style={{
                          background: "#d97706",
                          color: "#ffffff",
                          padding: "4px 12px",
                          borderRadius: 999,
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          fontFamily: "'Space Grotesk', sans-serif",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          border: "1.5px solid var(--foreground)",
                        }}
                      >
                        <TrophyIcon size={14} color="#ffffff" />
                        Triple Podium Sweep
                      </span>
                      <span className="badge" style={{ fontSize: "0.75rem", padding: "4px 10px" }}>
                        1st: AsPER
                      </span>
                      <span className="badge" style={{ fontSize: "0.75rem", padding: "4px 10px" }}>
                        2nd: Hex 7
                      </span>
                      <span className="badge" style={{ fontSize: "0.75rem", padding: "4px 10px" }}>
                        3rd: Gestravya
                      </span>
                    </div>
                    <h3 style={{ fontSize: "clamp(1.2rem, 3vw, 1.5rem)", fontWeight: 700 }}>
                      Triple Podium at Startup Expo — Bengal E-Summit 2026
                    </h3>
                  </div>
                  <span
                    style={{
                      background: "var(--surface-alt)",
                      border: "1px solid var(--border)",
                      padding: "6px 14px",
                      borderRadius: 8,
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "var(--text-secondary)",
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    Hosted by IEM &amp; UEM
                  </span>
                </div>

                <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.7, marginBottom: 24, maxWidth: 880 }}>
                  All three products from <strong>IQ &amp; INNOVATION</strong> swept the podium at the Startup Expo, <strong>Bengal E-Summit 2026</strong>: <strong>AsPER</strong> secured <strong>1st Prize (Winner)</strong>, <strong>Hex 7</strong> finished <strong>Runner-up</strong>, and <strong>Gestravya</strong> earned <strong>Second Runner-up</strong> — celebrating engineering excellence, real-world utility, and commercial feasibility.
                </p>

                {/* Media grid: Video + Trophy */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
                    gap: 20,
                  }}
                >
                  {/* Video Player (Muted by default) */}
                  <div
                    style={{
                      borderRadius: 12,
                      overflow: "hidden",
                      border: "2px solid var(--foreground)",
                      boxShadow: "var(--shadow-brutal-sm)",
                      background: "#000000",
                      position: "relative",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <div
                      style={{
                        padding: "8px 14px",
                        background: "var(--foreground)",
                        color: "#ffffff",
                        fontSize: "0.78rem",
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        fontFamily: "'Space Grotesk', sans-serif",
                      }}
                    >
                      <PlayCircleIcon size={16} color="#f59e0b" />
                      <span>Award Ceremony &amp; Video</span>
                    </div>
                    <video
                      controls
                      muted
                      playsInline
                      preload="metadata"
                      style={{
                        width: "100%",
                        height: 280,
                        objectFit: "contain",
                        backgroundColor: "#000000",
                      }}
                    >
                      <source src="/bengal-e-summit-video.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>

                  {/* Trophy Photo (Clickable to Expand) */}
                  <div
                    onClick={() =>
                      openLightbox([
                        {
                          src: "/bengal-e-summit-trophy.jpeg",
                          caption: "1st Prize Trophy — Bengal E-Summit 2026 (Awarded to AsPER)",
                        },
                        ...linkedInPosts[1].images,
                      ])
                    }
                    style={{
                      borderRadius: 12,
                      overflow: "hidden",
                      border: "2px solid var(--foreground)",
                      boxShadow: "var(--shadow-brutal-sm)",
                      background: "var(--surface-alt)",
                      display: "flex",
                      flexDirection: "column",
                      cursor: "pointer",
                      position: "relative",
                      transition: "var(--transition)",
                    }}
                    className="clickable-photo"
                  >
                    <div
                      style={{
                        padding: "8px 14px",
                        background: "var(--foreground)",
                        color: "#ffffff",
                        fontSize: "0.78rem",
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontFamily: "'Space Grotesk', sans-serif",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <TrophyIcon size={16} color="#f59e0b" />
                        <span>Official Trophy &amp; Event Gallery</span>
                      </div>
                      <span style={{ fontSize: "0.72rem", color: "#f59e0b", display: "flex", alignItems: "center", gap: 4 }}>
                        <ZoomInIcon size={13} /> Click to expand
                      </span>
                    </div>
                    <div style={{ position: "relative", width: "100%", height: 280 }}>
                      <Image
                        src="/bengal-e-summit-trophy.jpeg"
                        alt="Bengal E-Summit 1st Prize Trophy"
                        fill
                        style={{ objectFit: "cover" }}
                        sizes="(max-width: 768px) 100vw, 500px"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. IEEE YESIST12 Indonesia & 4. MAKAUT Event Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
                gap: 24,
              }}
            >
              {/* IEEE YESIST12 Indonesia Card */}
              <div
                className="card-brutal animate-fade-in-up delay-100"
                style={{
                  padding: 0,
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  background: "var(--surface)",
                }}
              >
                <div style={{ height: 6, background: "linear-gradient(90deg, #1a5fa8, #38bdf8)" }} />
                <div style={{ padding: "26px 22px", display: "flex", flexDirection: "column", flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
                    <span
                      style={{
                        background: "#1a5fa8",
                        color: "#ffffff",
                        padding: "4px 12px",
                        borderRadius: 999,
                        fontSize: "0.74rem",
                        fontWeight: 700,
                        fontFamily: "'Space Grotesk', sans-serif",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        border: "1.5px solid var(--foreground)",
                      }}
                    >
                      <GlobeIcon size={14} color="#ffffff" />
                      International Grand Finale
                    </span>
                    <span className="badge" style={{ fontSize: "0.72rem", padding: "3px 8px" }}>
                      IEEE YESIST12 2026
                    </span>
                  </div>

                  <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: 8, lineHeight: 1.25 }}>
                    Selected for IEEE YESIST12 2026 Grand Finale — Jakarta, Indonesia
                  </h3>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.65, marginBottom: 20, flex: 1 }}>
                    Selected out of <strong>2,000+ global submissions</strong> in the Maker Fair category, <strong>AsPER</strong>&apos;s project <em>&ldquo;Holo-Companion: A Multi-Modal Autonomous Robotic Assistant with Holographic Emotive Interface and Edge-AI Reasoning&rdquo;</em> earned an invitation to the Grand Finale in <strong>Jakarta, Indonesia</strong>.
                  </p>

                  {/* Attached PDF Preview Card */}
                  <div
                    style={{
                      background: "var(--surface-alt)",
                      border: "1.5px solid var(--border)",
                      borderRadius: 12,
                      padding: "16px",
                      marginBottom: 8,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                      flexWrap: "wrap",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 8,
                          background: "#e11d48",
                          color: "#ffffff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: 700,
                          fontSize: "0.75rem",
                          fontFamily: "'Space Grotesk', sans-serif",
                          flexShrink: 0,
                          border: "1.5px solid var(--foreground)",
                          boxShadow: "var(--shadow-brutal-sm)",
                        }}
                      >
                        PDF
                      </div>
                      <div>
                        <p style={{ fontWeight: 700, fontSize: "0.88rem", color: "var(--foreground)" }}>
                          IEEE Selection Letter
                        </p>
                        <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                          Official Global Qualification Document
                        </p>
                      </div>
                    </div>

                    <a
                      href="/international.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                      style={{
                        padding: "8px 16px",
                        fontSize: "0.8rem",
                        minHeight: 36,
                        gap: 6,
                      }}
                    >
                      <DownloadIcon size={14} color="var(--foreground)" />
                      <span>View PDF</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* MAKAUT & Bhartiya Bhasha Samiti Card (Clickable to Expand) */}
              <div
                className="card-brutal animate-fade-in-up delay-200"
                style={{
                  padding: 0,
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  background: "var(--surface)",
                }}
              >
                <div style={{ height: 6, background: "linear-gradient(90deg, #0e7c6b, #10b981)" }} />
                <div style={{ padding: "26px 22px", display: "flex", flexDirection: "column", flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                    <span
                      style={{
                        background: "#0e7c6b",
                        color: "#ffffff",
                        padding: "4px 12px",
                        borderRadius: 999,
                        fontSize: "0.74rem",
                        fontWeight: 700,
                        fontFamily: "'Space Grotesk', sans-serif",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        border: "1.5px solid var(--foreground)",
                      }}
                    >
                      <MedalIcon size={14} color="#ffffff" />
                      3rd Position Award
                    </span>
                    <span className="badge" style={{ fontSize: "0.72rem", padding: "3px 8px" }}>
                      Product: ARGUS
                    </span>
                  </div>

                  <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: 8, lineHeight: 1.25 }}>
                    3rd Position — Bhartiya Bhasha Samiti &amp; MAKAUT Board
                  </h3>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.65, marginBottom: 16 }}>
                    <strong>ARGUS</strong> emerged as the <strong>3rd Position Winner</strong> in a state innovation event organized by the <strong>Bhartiya Bhasha Samiti</strong> in collaboration with the <strong>MAKAUT Board</strong>, recognized for excellence in hardware and regional language accessibility.
                  </p>

                  {/* Attached MAKAUT image */}
                  <div
                    onClick={() =>
                      openLightbox([
                        {
                          src: "/makaut.jpeg",
                          caption: "ARGUS Recognition — Bhartiya Bhasha Samiti & MAKAUT Board 3rd Position",
                        },
                      ])
                    }
                    style={{
                      borderRadius: 12,
                      overflow: "hidden",
                      border: "2px solid var(--foreground)",
                      boxShadow: "var(--shadow-brutal-sm)",
                      position: "relative",
                      width: "100%",
                      height: 200,
                      marginTop: "auto",
                      background: "var(--surface-alt)",
                      cursor: "pointer",
                    }}
                    className="clickable-photo"
                  >
                    <Image
                      src="/makaut.jpeg"
                      alt="ARGUS - MAKAUT and Bhartiya Bhasha Samiti 3rd Position"
                      fill
                      style={{ objectFit: "cover" }}
                      sizes="(max-width: 768px) 100vw, 400px"
                    />
                    <div
                      style={{
                        position: "absolute",
                        bottom: 8,
                        right: 8,
                        background: "rgba(10, 26, 47, 0.85)",
                        color: "white",
                        padding: "4px 8px",
                        borderRadius: 6,
                        fontSize: "0.7rem",
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        gap: 4,
                        backdropFilter: "blur(4px)",
                      }}
                    >
                      <ZoomInIcon size={12} /> Expand
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 5. RISE Conclave 2026 in CSIR Gallery */}
            <div
              className="card-brutal animate-fade-in-up delay-300"
              style={{
                padding: 0,
                overflow: "hidden",
                background: "var(--surface)",
              }}
            >
              <div style={{ height: 6, background: "linear-gradient(90deg, #7c3aed, #a855f7)" }} />
              <div style={{ padding: "28px 24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 6 }}>
                      <span
                        style={{
                          background: "#7c3aed",
                          color: "#ffffff",
                          padding: "4px 12px",
                          borderRadius: 999,
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          fontFamily: "'Space Grotesk', sans-serif",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          border: "1.5px solid var(--foreground)",
                        }}
                      >
                        <SparklesIcon size={14} color="#ffffff" />
                        CSIR Scientific Showcase
                      </span>
                      <span className="badge" style={{ fontSize: "0.75rem", padding: "4px 10px" }}>
                        AsPER &amp; ARGUS
                      </span>
                    </div>
                    <h3 style={{ fontSize: "clamp(1.2rem, 3vw, 1.5rem)", fontWeight: 700 }}>
                      RISE Conclave 2026 — Four CSIR Laboratories (Kolkata)
                    </h3>
                  </div>
                  <span
                    style={{
                      background: "var(--surface-alt)",
                      border: "1px solid var(--border)",
                      padding: "6px 14px",
                      borderRadius: 8,
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "var(--text-secondary)",
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    6–7 September 2026 • CSIR-IICB / IMMT / CGCRI / CMERI
                  </span>
                </div>

                <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.7, marginBottom: 24, maxWidth: 900 }}>
                  Showcased both <strong>AsPER</strong> and <strong>ARGUS</strong> at the <strong>RISE (Research, Industry, Startup, Entrepreneurship) Conclave 2026</strong>, jointly organised by four CSIR laboratories (<strong>CSIR-IICB, CSIR-IMMT, CSIR-CGCRI, and CSIR-CMERI</strong>). Team ARGUS &amp; AsPER (Punarbosu Panja, Richi Paul, Shreyasi Samui, and Archisman Nebu) generated strong leads and collaboration interest from <strong>Robozonix</strong> and <strong>Mr. Aninda Ghosh, CA, SRMB Steel</strong>.
                </p>

                {/* 3-Image Showcase (Clickable to Expand) */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
                    gap: 16,
                  }}
                >
                  {conclaveImages.map((img, idx) => (
                    <div
                      key={idx}
                      onClick={() => openLightbox(conclaveImages, idx)}
                      style={{
                        borderRadius: 12,
                        overflow: "hidden",
                        border: "2px solid var(--foreground)",
                        boxShadow: "var(--shadow-brutal-sm)",
                        background: "var(--surface-alt)",
                        display: "flex",
                        flexDirection: "column",
                        cursor: "pointer",
                        transition: "var(--transition)",
                      }}
                      className="clickable-photo"
                    >
                      <div
                        style={{
                          position: "relative",
                          width: "100%",
                          height: 220,
                        }}
                      >
                        <Image
                          src={img.src}
                          alt={img.caption}
                          fill
                          style={{ objectFit: "cover" }}
                          sizes="(max-width: 768px) 100vw, 300px"
                        />
                        <div
                          style={{
                            position: "absolute",
                            top: 8,
                            right: 8,
                            background: "rgba(10, 26, 47, 0.8)",
                            color: "white",
                            padding: "3px 8px",
                            borderRadius: 6,
                            fontSize: "0.68rem",
                            fontWeight: 600,
                            display: "flex",
                            alignItems: "center",
                            gap: 4,
                            backdropFilter: "blur(4px)",
                          }}
                        >
                          <ZoomInIcon size={12} /> Expand
                        </div>
                      </div>
                      <div
                        style={{
                          padding: "10px 14px",
                          background: "var(--surface)",
                          borderTop: "1.5px solid var(--border)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--foreground)" }}>
                          {img.caption}
                        </span>
                        <span
                          style={{
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            color: "var(--primary)",
                            fontFamily: "'Space Grotesk', sans-serif",
                          }}
                        >
                          0{idx + 1} / 03
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ═══ Section 2: All LinkedIn Posts & Company Updates ═══ */}
        <div id="linkedin-updates" style={{ marginBottom: 72, scrollMarginTop: 96 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 16,
              marginBottom: 24,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: "#0a66c2",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "2px solid var(--foreground)",
                  boxShadow: "var(--shadow-brutal-sm)",
                  flexShrink: 0,
                }}
              >
                <LinkedInIcon size={22} color="#ffffff" />
              </div>
              <div>
                <h2 style={{ fontSize: "clamp(1.3rem, 3.5vw, 1.75rem)", fontWeight: 700, lineHeight: 1.2 }}>
                  Official LinkedIn Posts &amp; Updates
                </h2>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: 2 }}>
                  All {linkedInPosts.length} recent posts from IQ AND INNOVATION PVT. LTD. — click any image to inspect full gallery
                </p>
              </div>
            </div>

            <a
              href={LINKEDIN_COMPANY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: "8px 16px", fontSize: "0.82rem", minHeight: 38 }}
            >
              <LinkedInIcon size={16} color="#0a66c2" />
              <span>Follow on LinkedIn</span>
              <ExternalLinkIcon size={13} />
            </a>
          </div>

          {/* Category Filter Pills */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              marginBottom: 28,
            }}
          >
            {filterCategories.map((cat) => {
              const count =
                cat === "All"
                  ? linkedInPosts.length
                  : linkedInPosts.filter((p) => p.category === cat).length;
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: "8px 16px",
                    borderRadius: 999,
                    border: "2px solid var(--foreground)",
                    background: isSelected ? "var(--foreground)" : "var(--surface)",
                    color: isSelected ? "#ffffff" : "var(--foreground)",
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.82rem",
                    cursor: "pointer",
                    boxShadow: isSelected ? "none" : "var(--shadow-brutal-sm)",
                    transition: "var(--transition)",
                  }}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {/* Posts Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 460px), 1fr))",
              gap: 24,
            }}
          >
            {filteredPosts.map((post) => {
              const isExpanded = !!expandedPosts[post.id];
              const previewImages = post.images.slice(0, 4);
              const extraImagesCount = post.images.length - previewImages.length;

              return (
                <article
                  key={post.id}
                  className="card-brutal animate-fade-in-up"
                  style={{
                    padding: 0,
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    background: "var(--surface)",
                  }}
                >
                  <div style={{ height: 5, background: post.accentGradient }} />

                  <div style={{ padding: "22px 22px 24px", display: "flex", flexDirection: "column", flex: 1 }}>
                    {/* Meta badges */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 8,
                        flexWrap: "wrap",
                        marginBottom: 12,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                        <span
                          style={{
                            background: post.accentColor,
                            color: "#ffffff",
                            padding: "3px 10px",
                            borderRadius: 999,
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            fontFamily: "'Space Grotesk', sans-serif",
                            border: "1.5px solid var(--foreground)",
                          }}
                        >
                          {post.badge}
                        </span>
                        <span className="badge" style={{ fontSize: "0.72rem", padding: "3px 9px" }}>
                          {post.tag}
                        </span>
                      </div>
                      <span
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 600,
                          color: "var(--text-muted)",
                          fontFamily: "'Space Grotesk', sans-serif",
                        }}
                      >
                        {post.periodLabel}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 style={{ fontSize: "1.18rem", fontWeight: 700, lineHeight: 1.3, marginBottom: 10 }}>
                      {post.title}
                    </h3>

                    {/* Summary or Full Text */}
                    {!isExpanded ? (
                      <p
                        style={{
                          color: "var(--text-secondary)",
                          fontSize: "0.88rem",
                          lineHeight: 1.65,
                          marginBottom: 14,
                        }}
                      >
                        {post.summary}
                      </p>
                    ) : (
                      <div
                        style={{
                          background: "var(--surface-alt)",
                          border: "1.5px solid var(--border)",
                          borderRadius: 10,
                          padding: "14px 16px",
                          marginBottom: 14,
                          fontSize: "0.84rem",
                          lineHeight: 1.65,
                          color: "var(--text-secondary)",
                          whiteSpace: "pre-line",
                          maxHeight: 340,
                          overflowY: "auto",
                        }}
                      >
                        {post.fullText}
                      </div>
                    )}

                    {/* Photo thumbnails grid */}
                    {previewImages.length > 0 && (
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns:
                            previewImages.length === 1
                              ? "1fr"
                              : "repeat(2, minmax(0, 1fr))",
                          gap: 10,
                          marginBottom: 16,
                          marginTop: "auto",
                        }}
                      >
                        {previewImages.map((img, idx) => {
                          const isLastWithMore = idx === previewImages.length - 1 && extraImagesCount > 0;
                          return (
                            <div
                              key={img.src}
                              onClick={() => openLightbox(post.images, idx)}
                              className="clickable-photo"
                              style={{
                                position: "relative",
                                width: "100%",
                                height: previewImages.length === 1 ? 220 : 145,
                                borderRadius: 10,
                                overflow: "hidden",
                                border: "1.5px solid var(--foreground)",
                                background: "var(--surface-alt)",
                                cursor: "pointer",
                                transition: "var(--transition)",
                              }}
                            >
                              <Image
                                src={img.src}
                                alt={img.caption}
                                fill
                                style={{ objectFit: "cover" }}
                                sizes="(max-width: 768px) 100vw, 260px"
                              />
                              {isLastWithMore ? (
                                <div
                                  style={{
                                    position: "absolute",
                                    inset: 0,
                                    background: "rgba(10, 26, 47, 0.65)",
                                    color: "#ffffff",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontFamily: "'Space Grotesk', sans-serif",
                                    fontWeight: 700,
                                    fontSize: "1.05rem",
                                  }}
                                >
                                  +{extraImagesCount} more photos
                                </div>
                              ) : (
                                <div
                                  style={{
                                    position: "absolute",
                                    bottom: 6,
                                    right: 6,
                                    background: "rgba(10, 26, 47, 0.8)",
                                    color: "white",
                                    padding: "3px 7px",
                                    borderRadius: 6,
                                    fontSize: "0.66rem",
                                    fontWeight: 600,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 3,
                                  }}
                                >
                                  <ZoomInIcon size={11} /> Expand
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Action footer */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 10,
                        flexWrap: "wrap",
                        paddingTop: 12,
                        borderTop: "1.5px solid var(--border)",
                      }}
                    >
                      <button
                        onClick={() => toggleExpanded(post.id)}
                        style={{
                          background: "var(--surface-alt)",
                          border: "1.5px solid var(--border)",
                          borderRadius: 8,
                          padding: "6px 12px",
                          fontSize: "0.78rem",
                          fontWeight: 600,
                          color: "var(--foreground)",
                          fontFamily: "'Space Grotesk', sans-serif",
                          cursor: "pointer",
                        }}
                      >
                        {isExpanded ? "Hide Full Post" : "Read Full Post"}
                      </button>

                      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                        {post.externalLink && (
                          <a
                            href={post.externalLink.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              fontSize: "0.78rem",
                              fontWeight: 600,
                              color: "var(--primary)",
                              textDecoration: "none",
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 4,
                              fontFamily: "'Space Grotesk', sans-serif",
                            }}
                          >
                            <span>{post.externalLink.label}</span>
                            <ExternalLinkIcon size={12} color="var(--primary)" />
                          </a>
                        )}
                        <a
                          href={post.permalink}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            fontSize: "0.78rem",
                            fontWeight: 700,
                            color: "#0a66c2",
                            textDecoration: "none",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 5,
                            fontFamily: "'Space Grotesk', sans-serif",
                          }}
                        >
                          <LinkedInIcon size={14} color="#0a66c2" />
                          <span>View on LinkedIn</span>
                          <ExternalLinkIcon size={12} color="#0a66c2" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* ═══ Section 3: Contracts & Pilots ═══ */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: "var(--primary-dark)",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "2px solid var(--foreground)",
                boxShadow: "var(--shadow-brutal-sm)",
              }}
            >
              <ClipboardIcon size={20} color="#ffffff" />
            </div>
            <h2 style={{ fontSize: "clamp(1.25rem, 3.5vw, 1.6rem)", fontWeight: 700 }}>
              Active Contracts &amp; Pilots
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))",
              gap: 20,
            }}
          >
            {contracts.map((c, i) => (
              <div
                key={c.partner}
                className={`card-brutal animate-fade-in-up delay-${(i + 1) * 100}`}
                style={{ padding: "24px 26px" }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: 12,
                    gap: 10,
                    flexWrap: "wrap",
                  }}
                >
                  <h4 style={{ fontSize: "1.08rem", fontWeight: 700, flex: "1 1 180px" }}>{c.partner}</h4>
                  <span
                    style={{
                      background: "var(--primary)",
                      color: "white",
                      padding: "4px 10px",
                      borderRadius: 6,
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      fontFamily: "'Space Grotesk', sans-serif",
                      border: "1.5px solid var(--foreground)",
                    }}
                  >
                    {c.status}
                  </span>
                </div>
                <div className="badge" style={{ marginBottom: 12, fontSize: "0.74rem" }}>
                  <ShieldCheckIcon size={14} color="var(--primary)" />
                  <span>{c.type}</span>
                </div>
                <p
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "0.86rem",
                    lineHeight: 1.65,
                    marginTop: 6,
                  }}
                >
                  {c.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global styles for clickable photo hover effect */}
      <style jsx global>{`
        .clickable-photo:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-brutal-hover) !important;
        }
      `}</style>
    </div>
  );
}
