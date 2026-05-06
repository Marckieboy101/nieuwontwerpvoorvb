import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useKiosk } from '../../context/KioskContext';
import { THEME } from '../../constants';

export const Cursor: React.FC = () => {
  const { gesture, setGesture } = useKiosk();
  const [isHovering, setIsHovering] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval: any;
    if (gesture.activeHoverId) {
      setIsHovering(true);
      const startTime = Date.now();
      interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const currentProgress = Math.min(elapsed / THEME.animation.hoverDuration, 1);
        setProgress(currentProgress);
        
        if (currentProgress === 1) {
          // Trigger click logic if needed from here or via context
          const element = document.getElementById(gesture.activeHoverId!);
          if (element) {
            element.click();
            setGesture(prev => ({ ...prev, activeHoverId: null }));
          }
        }
      }, 16);
    } else {
      setIsHovering(false);
      setProgress(0);
    }
    return () => clearInterval(interval);
  }, [gesture.activeHoverId, setGesture]);

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-[100]"
      style={{
        transform: `translate(${gesture.cursorPos.x * 100}vw, ${gesture.cursorPos.y * 100}vh)`
      }}
    >
      <motion.div 
        className="relative -translate-x-1/2 -translate-y-1/2"
        animate={{
          scale: gesture.isPinching ? 0.8 : 1,
        }}
      >
        {/* Main Cursor Visuals */}
        <div className="relative flex items-center justify-center">
            {/* Outer Ring */}
            <div className="w-16 h-16 border-2 border-white/30 rounded-full flex items-center justify-center" />
            
            {/* Inner Ring + Point */}
            <div className="absolute w-12 h-12 border-2 border-white rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]" />
            </div>

            {/* Hover Data Tag */}
            <AnimatePresence>
                {isHovering && (
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 40 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="absolute left-full bg-black/80 backdrop-blur-md px-3 py-1 rounded border border-white/20 whitespace-nowrap"
                >
                    <span className="text-[10px] font-bold tracking-widest text-white uppercase">
                        Hovering {(progress * 2).toFixed(1)}s
                    </span>
                </motion.div>
                )}
            </AnimatePresence>
        </div>

        {/* Loading Ring (Overlay) */}
        {isHovering && (
          <svg className="absolute -inset-8 w-16 h-16 -rotate-90">
            <motion.circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke="#ff1e1e"
              strokeWidth="2"
              strokeDasharray="175.92"
              strokeDashoffset={175.92 * (1 - progress)}
              strokeLinecap="round"
              initial={{ strokeDashoffset: 175.92 }}
              animate={{ filter: 'drop-shadow(0 0 8px #ff1e1e)' }}
            />
          </svg>
        )}
      </motion.div>
    </div>
  );
};
