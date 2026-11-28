import { motion, useReducedMotion } from "framer-motion";

type WordRevealProps = { text: string; className?: string };

export function WordReveal({ text, className }: WordRevealProps) {
  const reduceMotion = useReducedMotion();
  const words = text.split(/\s+/);

  return (
    <motion.p
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "50px" }}
      variants={{
        visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.07 } },
      }}
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="inline-block"
          variants={
            reduceMotion
              ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
              : {
                  hidden: { opacity: 0, y: 12, filter: "blur(8px)" },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transition: { duration: 0.5 },
                  },
                }
          }
        >
          {word}
          {index < words.length - 1 ? "\u00a0" : ""}
        </motion.span>
      ))}
    </motion.p>
  );
}
