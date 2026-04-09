import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const [isHovering, setIsHovering] = useState(false);
  const [isViewMode, setIsViewMode] = useState(false);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check if target is a link or button, or has data-cursor="pointer"
      const isPointer = 
        window.getComputedStyle(target).cursor === "pointer" || 
        target.closest("a") || 
        target.closest("button") || 
        target.closest("[data-cursor='pointer']");
        
      const isView = target.closest("[data-cursor='view']");
        
      setIsHovering(!!isPointer && !isView);
      setIsViewMode(!!isView);
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY]);

  // Only show on devices with a fine pointer (desktop)
  if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
    return null;
  }

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center rounded-full mix-blend-difference"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        translateX: "-50%",
        translateY: "-50%",
      }}
      initial={{ width: 12, height: 12, backgroundColor: "#c6f135" }}
      animate={{
        width: isViewMode ? 80 : isHovering ? 40 : 12,
        height: isViewMode ? 80 : isHovering ? 40 : 12,
        backgroundColor: isViewMode ? "transparent" : "#c6f135",
        border: isViewMode ? "2px solid #c6f135" : "none",
        opacity: isViewMode ? 1 : isHovering ? 0.5 : 1,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {isViewMode && (
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[#c6f135] text-[10px] font-bold tracking-widest uppercase"
        >
          View
        </motion.span>
      )}
    </motion.div>
  );
}
