import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { useKiosk } from '../../context/KioskContext';

interface GestureSliderProps {
  value: number;
  onChange: (val: number) => void;
  label: string;
}

export const GestureSlider: React.FC<GestureSliderProps> = ({ value, onChange, label }) => {
  const { gesture } = useKiosk();
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sliderRef.current) return;

    const rect = sliderRef.current.getBoundingClientRect();
    const cx = gesture.cursorPos.x * window.innerWidth;
    const cy = gesture.cursorPos.y * window.innerHeight;

    const isNear = cy >= rect.top - 50 && cy <= rect.bottom + 50 && 
                   cx >= rect.left - 20 && cx <= rect.right + 20;

    if (isNear && gesture.isPinching) {
      setIsDragging(true);
    } else if (!gesture.isPinching || gesture.isOpenHand) {
      setIsDragging(false);
    }

    if (isDragging) {
      const newValue = Math.max(0, Math.min(1, (cx - rect.left) / rect.width));
      onChange(newValue);
    }
  }, [gesture.cursorPos.x, gesture.cursorPos.y, gesture.isPinching, gesture.isOpenHand, isDragging, onChange]);

  return (
    <div className="w-full space-y-6">
      <div className="flex justify-between items-end">
        <span className="text-3xl font-bold text-white uppercase tracking-[0.2em]">{label}</span>
        <span className="text-red-600 font-mono text-xl">{(value * 100).toFixed(0)}%</span>
      </div>
      
      <div 
        ref={sliderRef}
        className="relative h-12 flex items-center group cursor-none"
      >
        {/* Track */}
        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-red-600 to-red-400"
            style={{ width: `${value * 100}%` }}
          />
        </div>

        {/* Handle */}
        <motion.div
          className="absolute w-8 h-8 bg-white rounded-full border-4 border-red-600 shadow-[0_0_20px_rgba(220,38,38,0.5)] z-10"
          style={{ left: `calc(${value * 100}% - 16px)` }}
          animate={{
            scale: isDragging ? 1.5 : 1,
            boxShadow: isDragging ? "0 0 40px rgba(220,38,38,0.8)" : "0 0 20px rgba(220,38,38,0.5)"
          }}
        />

        {/* Labels */}
        <div className="absolute -bottom-8 left-0 text-[10px] uppercase text-zinc-600 tracking-widest font-bold">NO</div>
        <div className="absolute -bottom-8 right-0 text-[10px] uppercase text-zinc-600 tracking-widest font-bold">YES</div>
      </div>

      {isDragging && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-[10px] text-red-600 animate-pulse font-mono tracking-widest uppercase pt-4"
        >
          [ Dragging Locked ]
        </motion.div>
      )}
    </div>
  );
};
