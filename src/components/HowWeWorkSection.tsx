"use client";

import { useEffect, useRef } from "react";
import ScrollReveal from "@/components/ScrollReveal";

interface Stage {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

const STAGES: Stage[] = [
  {
    number: "01",
    title: "Understand Your Business",
    description:
      "Deep dive into current operating models, pain points, data flow, balance sheets, and team friction points.",
    deliverable: "Diagnostic Baseline Audit",
  },
  {
    number: "02",
    title: "Identify Key Priorities",
    description:
      "Isolate high-impact friction points. Separate vanity optimizations from direct cash-flow and operational bottlenecks.",
    deliverable: "Strategic Impact Matrix",
  },
  {
    number: "03",
    title: "Design Practical Improvements",
    description:
      "Engineer fit-for-purpose workflows, chart of accounts revisions, automation maps, and role accountabilities.",
    deliverable: "Target Operating Blueprint",
  },
  {
    number: "04",
    title: "Implement Systems & Processes",
    description:
      "Hands-on configuration of cloud ERPs, automated reconciliations, role-playbooks, and change management.",
    deliverable: "Live System Deployment",
  },
  {
    number: "05",
    title: "Review Progress",
    description:
      "Continuous variance testing, executive reviews, KPI monitoring, and operational fine-tuning for durability.",
    deliverable: "Monthly Health Scorecard",
  },
];

export default function HowWeWorkSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const offsetsRef = useRef<number[]>([0, 0, 0, 0, 0]);
  const layoutModeRef = useRef<"desktop" | "tablet" | "mobile">("desktop");

  useEffect(() => {
    const gridEl = gridRef.current;
    if (!gridEl) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const measureLayout = () => {
      const width = window.innerWidth;
      if (width >= 1024) {
        layoutModeRef.current = "desktop";
      } else if (width >= 768) {
        layoutModeRef.current = "tablet";
      } else {
        layoutModeRef.current = "mobile";
      }

      const gridCenterX = gridEl.clientWidth / 2;
      offsetsRef.current = STAGES.map((_, idx) => {
        const slot = slotRefs.current[idx];
        if (!slot) return 0;
        const slotCenterX = slot.offsetLeft + slot.offsetWidth / 2;
        return gridCenterX - slotCenterX;
      });
    };

    const applyTransforms = () => {
      if (prefersReducedMotion) {
        cardRefs.current.forEach((card) => {
          if (card) {
            card.style.transform = "translate3d(0, 0, 0) rotate(0deg) scale(1)";
          }
        });
        if (lineRef.current) {
          lineRef.current.style.opacity = "1";
        }
        return;
      }

      const rect = gridEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Bidirectional three-phase scroll envelope:
      // 1. Entering from below: cards spread from center deck -> grid slots as section enters view
      // 2. Viewing plateau: cards remain cleanly in place while centered in the viewport
      // 3. Exiting upward (scrolling further down): cards pull back together into the center deck
      const enterStart = vh * 0.94;
      const enterEnd = vh * 0.48;
      const enterRaw = (enterStart - rect.top) / Math.max(1, enterStart - enterEnd);
      const enterClamped = Math.max(0, Math.min(1, enterRaw));

      const exitStart = vh * 0.56;
      const exitEnd = vh * 0.08;
      const exitRaw = (rect.bottom - exitEnd) / Math.max(1, exitStart - exitEnd);
      const exitClamped = Math.max(0, Math.min(1, exitRaw));

      const clamped = Math.min(enterClamped, exitClamped);
      // Smoothstep easing for natural bidirectional acceleration/deceleration
      const eased = clamped * clamped * (3 - 2 * clamped);
      const inv = 1 - eased;

      const mode = layoutModeRef.current;

      cardRefs.current.forEach((card, idx) => {
        if (!card) return;

        let tx = 0;
        let ty = 0;
        let rot = 0;
        let scale = 1;

        if (mode === "desktop") {
          // 5 columns side-by-side: fan together in the center when scrolled up, spread out when scrolled down
          const toCenter = offsetsRef.current[idx] ?? 0;
          const fanPeekX = (idx - 2) * 20;
          const fanArcY = Math.abs(idx - 2) * 7 - 8;

          tx = (toCenter + fanPeekX) * inv;
          ty = fanArcY * inv;
          rot = (idx - 2) * 3.6 * inv;
          scale = 1 - 0.04 * inv;
        } else if (mode === "tablet") {
          // 2-column grid: converge horizontally toward center and draw rows gently closer
          const toCenter = offsetsRef.current[idx] ?? 0;
          const fanPeekX = (idx - 2) * 10;

          tx = (toCenter * 0.85 + fanPeekX) * inv;
          ty = (2 - idx) * 28 * inv;
          rot = (idx - 2) * 3 * inv;
          scale = 1 - 0.035 * inv;
        } else {
          // Mobile single column: alternating fan tilt & compact vertical cluster without horizontal overflow
          tx = (idx % 2 === 0 ? -12 : 12) * inv;
          ty = (2 - idx) * 24 * inv;
          rot = (idx - 2) * 2.4 * inv;
          scale = 1 - 0.04 * inv;
        }

        card.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      });

      if (lineRef.current) {
        const lineOpacity = Math.max(0, Math.min(1, (eased - 0.4) / 0.6));
        lineRef.current.style.opacity = lineOpacity.toFixed(3);
      }
    };

    let rafId: number | null = null;
    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        applyTransforms();
      });
    };

    const handleResize = () => {
      measureLayout();
      scheduleUpdate();
    };

    measureLayout();
    applyTransforms();

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            measureLayout();
            scheduleUpdate();
          })
        : null;

    if (resizeObserver) {
      resizeObserver.observe(gridEl);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", handleResize);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 overflow-hidden">
      <div className="rounded-2xl sm:rounded-3xl bg-[#040E08]/85 border border-[#173D29]/75 p-7 sm:p-10 lg:p-12 shadow-[0_12px_44px_rgba(0,0,0,0.7)] backdrop-blur-md">
        {/* Header */}
        <ScrollReveal direction="bottom" distance={30}>
          <div className="max-w-3xl mb-10 sm:mb-12">
            <span className="inline-block text-[11px] sm:text-[11.5px] font-sans font-semibold tracking-[0.22em] text-[#E8C87A] uppercase mb-3 drop-shadow-sm">
              DISCIPLINED METHODOLOGY
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#FFFFFF] leading-tight mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
              How We Work
            </h2>
            <p className="text-[#D4E8DC] text-sm sm:text-[15px] font-light leading-relaxed">
              Advisory cannot be guesswork. We execute an uncompromising 5-stage transformation framework designed to safeguard capital, establish clarity, and deploy resilient operational infrastructure.
            </p>
          </div>
        </ScrollReveal>

        {/* 5-Column Grid with Bidirectional Scroll Fan-to-Grid Animation */}
        <div
          ref={gridRef}
          className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 py-3 sm:py-4"
        >
          {/* Subtle Desktop Dashed Connector Line (fades in as cards spread apart) */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute left-10 right-10 top-1/2 -translate-y-1/2 border-t border-dashed border-[#245A3E]/70 z-0"
            style={{ opacity: 0 }}
          />

          {STAGES.map((stage, idx) => (
            <div
              key={stage.number}
              ref={(el) => {
                slotRefs.current[idx] = el;
              }}
              className="relative h-full"
              style={{ zIndex: 10 + idx }}
            >
              <div
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="flex flex-col justify-between h-full rounded-xl bg-[#030D07]/95 border border-[#17422C]/90 p-6 hover:border-[#E8C87A]/45 hover:bg-[#05150C] transition-colors duration-300 shadow-[0_8px_28px_rgba(0,0,0,0.65)] backdrop-blur-sm will-change-transform origin-center"
              >
                <div>
                  {/* Number */}
                  <span className="font-serif text-3xl sm:text-4xl text-[#E8C87A] font-light block mb-4 leading-none drop-shadow-sm">
                    {stage.number}
                  </span>

                  {/* Title */}
                  <h3 className="font-sans font-semibold text-[15px] text-[#FFFFFF] leading-snug mb-3">
                    {stage.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[12.5px] text-[#CFE3D8] leading-relaxed font-light mb-8">
                    {stage.description}
                  </p>
                </div>

                {/* Deliverable Footer */}
                <div className="pt-4 border-t border-[#123120]">
                  <span className="text-[9.5px] font-sans font-semibold uppercase tracking-[0.2em] text-[#8FB7A1] block mb-1">
                    DELIVERABLE
                  </span>
                  <span className="text-[12px] font-medium text-[#FFFFFF] block leading-tight">
                    {stage.deliverable}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
