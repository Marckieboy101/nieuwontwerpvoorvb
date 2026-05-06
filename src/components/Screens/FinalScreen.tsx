import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { useKiosk } from '../../context/KioskContext';
import { THEME } from '../../constants';
import { Heart } from 'lucide-react';

export const FinalScreen: React.FC = () => {
  const { resetKiosk, gesture } = useKiosk();

  // Reset on Thumbs up
  useEffect(() => {
    if (gesture.isThumbsUp) {
      const timer = setTimeout(() => {
        resetKiosk();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [gesture.isThumbsUp, resetKiosk]);

  // Auto-reset after 30 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      resetKiosk();
    }, 30000);
    return () => clearTimeout(timer);
  }, [resetKiosk]);

  return (
    <div className="h-full flex flex-col items-center justify-center text-center p-12 space-y-12">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="w-32 h-32 bg-red-600 rounded-full flex items-center justify-center shadow-[0_0_60px_rgba(220,38,38,0.6)]"
      >
        <Heart size={64} className="text-white fill-white" />
      </motion.div>

      <div className="space-y-4">
        <h2 className="text-7xl font-black text-white uppercase tracking-tighter">THANK YOU <br />FOR VISITING</h2>
        <p className="text-xl text-zinc-500 font-light max-w-2xl mx-auto">
          We can't wait to see you at VanBeresteyn. <br />
          Your personalized recommendations have been saved to our community pool.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="flex flex-col items-center space-y-4 pt-12"
      >
        <div className="px-8 py-4 border border-red-600/50 rounded-2xl bg-red-600/5 backdrop-blur-md">
          <p className="text-red-500 font-mono tracking-[0.3em] uppercase text-sm">
            Thumbs up <span className="text-white">👍</span> to finish
          </p>
        </div>
        <p className="text-[10px] text-zinc-600 uppercase tracking-widest">Kiosk will reset automatically in 30s</p>
      </motion.div>
    </div>
  );
};
