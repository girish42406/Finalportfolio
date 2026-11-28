import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { ReactNode } from "react";
import { useRef } from "react";

type ScrollTimelineProps = {
  children: ReactNode;
  className?: string;
};

export function ScrollTimeline({
  children,
  className = "opensource-timeline",
}: ScrollTimelineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.8"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className={className} ref={ref}>
      <div className="opensource-timeline-track" aria-hidden="true">
        <motion.div
          className="opensource-timeline-progress"
          style={{ scaleY: reduceMotion ? 1 : scaleY }}
        />
      </div>
      {children}
    </div>
  );
}
