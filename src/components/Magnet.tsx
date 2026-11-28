import { useReducedMotion } from "framer-motion";
import {
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";

type MagnetProps = { children: ReactNode; className?: string };

export function Magnet({ children, className }: MagnetProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);
  const reduceMotion = useReducedMotion();

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || reduceMotion) return;
    setActive(true);
    const bounds = event.currentTarget.getBoundingClientRect();
    setOffset({
      x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
      y: ((event.clientY - bounds.top) / bounds.height - 0.5) * 2,
    });
  }

  return (
    <div
      className={className}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        setActive(false);
        setOffset({ x: 0, y: 0 });
      }}
      style={{
        padding: 60,
        margin: -60,
        touchAction: "pan-y",
      }}
    >
      <div
        className={`magnet-content${active ? " magnet-active" : ""}`}
        style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      >
        {children}
      </div>
    </div>
  );
}
