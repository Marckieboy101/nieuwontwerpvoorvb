import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { useKiosk } from '../../context/KioskContext';
import { KioskStep } from '../../types';
import { MousePointer2, Hand, ThumbsUp } from 'lucide-react';
import { HandButton } from '../Shared/HandButton';

export const IntroScreen: React.FC = () => {
  const { setStep } = useKiosk();

  return (
    <div className="h-full flex flex-col items-center justify-center p-12 max-w-6xl mx-auto overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, scale: 0.7, filter: 'blur(20px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl font-bold text-white mb-4">Master the Controls</h2>
        <p className="text-xl text-zinc-400">Your body is the interface. No mouse needed.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-16 px-4">
        {[
          { icon: MousePointer2, title: 'HOVER', desc: 'Hold for 2 seconds to select items' },
          { icon: Hand, title: 'PINCH', desc: 'Pinch fingers to drag sliders' },
          { icon: ThumbsUp, title: 'CONFIRM', desc: 'Thumbs up to save and continue' }
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.3 + (i * 0.1), duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="p-8 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center text-center space-y-4 backdrop-blur-md hover:bg-white/10 transition-colors duration-500"
          >
            <div className="w-16 h-16 rounded-full bg-red-600/20 border border-red-600/40 flex items-center justify-center text-red-600">
              <item.icon size={32} />
            </div>
            <h3 className="text-xl font-bold text-white uppercase tracking-wider">{item.title}</h3>
            <p className="text-zinc-400 text-sm">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <HandButton 
          id="btn-start" 
          onClick={() => setStep(KioskStep.GENRE_SELECTION)}
          className="px-12 py-6 text-2xl font-bold uppercase tracking-[0.2em]"
        >
          Start Experience
        </HandButton>
      </motion.div>
    </div>
  );
};
