import React, { useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useKiosk } from '../../context/KioskContext';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface HandButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  id: string;
}

export const HandButton: React.FC<HandButtonProps> = ({ id, className, children, ...props }) => {
  const { gesture, setGesture } = useKiosk();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const checkHover = () => {
      if (!buttonRef.current) return;
      
      const rect = buttonRef.current.getBoundingClientRect();
      const cx = gesture.cursorPos.x * window.innerWidth;
      const cy = gesture.cursorPos.y * window.innerHeight;

      const isInside = cx >= rect.left && cx <= rect.right && cy >= rect.top && cy <= rect.bottom;

      if (isInside && gesture.activeHoverId !== id) {
        setGesture(prev => ({ ...prev, activeHoverId: id }));
      } else if (!isInside && gesture.activeHoverId === id) {
        setGesture(prev => ({ ...prev, activeHoverId: null }));
      }
    };

    const interval = setInterval(checkHover, 50);
    return () => clearInterval(interval);
  }, [gesture.cursorPos.x, gesture.cursorPos.y, gesture.activeHoverId, id, setGesture]);

  const isActive = gesture.activeHoverId === id;

  return (
    <motion.button
      ref={buttonRef}
      id={id}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative rounded-2xl overflow-hidden glass transition-all duration-300",
        "bg-white/5 border border-white/10",
        isActive && "border-2 border-[#ff1e1e] bg-white/10 shadow-[0_0_30px_rgba(255,30,30,0.2)]",
        className
      )}
      {...props}
    >
      {isActive && (
        <motion.div 
          className="absolute -inset-1 bg-[#ff1e1e] opacity-20 blur-md rounded-2xl z-0"
          layoutId={`glow-${id}`}
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.button>
  );
};
