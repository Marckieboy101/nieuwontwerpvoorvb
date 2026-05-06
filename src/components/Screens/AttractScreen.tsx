import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useKiosk } from '../../context/KioskContext';
import { KioskStep } from '../../types';

export const AttractScreen: React.FC = () => {
  const { setStep, gesture } = useKiosk();

  const [isTransitioning, setIsTransitioning] = React.useState(false);

  // Auto-detect if someone is active (not looking at the corners)
  useEffect(() => {
    // If cursor is not in default 0.5, 0.5 and not transitioning yet
    if ((gesture.cursorPos.x !== 0.5 || gesture.cursorPos.y !== 0.5) && !isTransitioning) {
      setIsTransitioning(true);
      const timer = setTimeout(() => {
        setStep(KioskStep.INTRO);
      }, 1050); // Peak of the light flash
      return () => clearTimeout(timer);
    }
  }, [gesture.cursorPos.x, gesture.cursorPos.y, isTransitioning, setStep]);

  return (
    <div className="h-full flex flex-col items-center justify-center text-center p-8 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isTransitioning ? { opacity: 0, scale: 0.5, filter: 'blur(20px)', y: -100 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-6 z-10"
      >
        <motion.h1 
          className="text-8xl md:text-[10rem] font-black tracking-tighter text-white uppercase italic leading-[0.8] mb-8"
          animate={{ 
            textShadow: [
              "0 0 10px rgba(255,30,30,0.3)",
              "0 0 40px rgba(255,30,30,0.6)",
              "0 0 10px rgba(255,30,30,0.3)"
            ]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          COME <br /> CLOSER
        </motion.h1>
        
        <motion.p 
          className="text-2xl text-white/40 font-bold tracking-[0.4em] uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          Discover your cinematic destiny
        </motion.p>
      </motion.div>

      {/* Detection Portal Effect */}
      <AnimatePresence>
        {isTransitioning && (
          <>
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 6, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 inset-y-0 m-auto w-40 h-40 border-[20px] border-[#ff1e1e] rounded-full z-20 blur-sm mix-blend-screen"
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1, times: [0, 0.8, 0.9, 1], delay: 0.2 }}
              className="absolute inset-0 bg-white z-30"
            />
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 8, opacity: 0.5 }}
              transition={{ duration: 1.5, delay: 0.1 }}
              className="absolute inset-x-0 inset-y-0 m-auto w-20 h-20 bg-[#ff1e1e] rounded-full z-0 blur-[100px]"
            />
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
