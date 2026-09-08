import { type FC, useEffect, useState } from "react";

import { motion, useMotionValue, useSpring } from "framer-motion";
const CustomCursor: FC = () => {
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 300, damping: 30, mass: 0.5 });
  const ringY = useSpring(dotY, { stiffness: 300, damping: 30, mass: 0.5 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
    };

    const isInteractive = (el: EventTarget | null) =>
      el instanceof HTMLElement && el.closest("a, button, input, textarea, .project-row");

    const over = (e: MouseEvent) => {
      if (isInteractive(e.target)) setHovering(true);
    };
    const out = (e: MouseEvent) => {
      if (isInteractive(e.target)) setHovering(false);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    window.addEventListener("mouseout", out);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mouseout", out);
    };
  }, [dotX, dotY]);

  return (
    <>
      <motion.div className="custom-cursor" style={{ x: dotX, y: dotY, translateX: -4, translateY: -4 }} />
      <motion.div
        className={`custom-cursor-follower${hovering ? " is-hovering" : ""}`}
        style={{ x: ringX, y: ringY }}
      />
    </>
  );
};

export default CustomCursor;
