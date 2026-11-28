import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type ScrollWordRevealProps = { text: string; className?: string };

function ScrollWord({
  word,
  index,
  total,
  progress,
  reduceMotion,
}: {
  word: string;
  index: number;
  total: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  reduceMotion: boolean;
}) {
  const opacity = useTransform(
    progress,
    [index / total, (index + 1) / total],
    reduceMotion ? [1, 1] : [0.2, 1],
  );
  return (
    <motion.span
      style={{ opacity }}
      className="inline-block"
      aria-hidden="true"
    >
      {word}
      {index < total - 1 ? "\u00a0" : ""}
    </motion.span>
  );
}

export function ScrollWordReveal({ text, className }: ScrollWordRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"],
  });
  const words = text.split(/\s+/);

  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((word, index) => (
        <ScrollWord
          key={`${word}-${index}`}
          word={word}
          index={index}
          total={words.length}
          progress={scrollYProgress}
          reduceMotion={Boolean(reduceMotion)}
        />
      ))}
    </p>
  );
}
