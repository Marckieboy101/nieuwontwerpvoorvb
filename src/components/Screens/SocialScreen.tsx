import React from 'react';
import { motion } from 'motion/react';
import { useKiosk } from '../../context/KioskContext';
import { KioskStep } from '../../types';
import { HandButton } from '../Shared/HandButton';
import { Instagram, Disc as Discord, Github, Youtube, QrCode } from 'lucide-react';

export const SocialScreen: React.FC = () => {
  const { setStep } = useKiosk();

  return (
    <div className="h-full flex flex-col p-12 max-w-6xl mx-auto w-full items-center justify-center">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h2 className="text-6xl font-black text-white uppercase leading-none">Stay <br /><span className="text-red-600">Connected</span></h2>
            <p className="text-xl text-zinc-500 font-light">VanBeresteyn is more than a building—it's a digital community. Find us where you are.</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Instagram, label: '@VanBeresteyn', color: 'hover:text-pink-500' },
              { icon: Discord, label: 'Join Discord', color: 'hover:text-indigo-500' },
              { icon: Youtube, label: 'Watch Trailers', color: 'hover:text-red-500' },
              { icon: Github, label: 'Open Platform', color: 'hover:text-zinc-300' }
            ].map((social, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 10 }}
                className={`flex items-center space-x-3 text-zinc-400 font-medium transition-colors cursor-pointer ${social.color}`}
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <social.icon size={20} />
                </div>
                <span className="text-sm">{social.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative aspect-square flex items-center justify-center"
        >
          {/* Animated Glow Rings */}
          <div className="absolute inset-0 border border-red-600/20 rounded-[3rem] animate-ping" />
          <div className="absolute inset-4 border border-red-600/30 rounded-[2.5rem] animate-pulse" />
          
          <div className="bg-white/5 backdrop-blur-3xl p-12 rounded-[2rem] border border-white/10 flex flex-col items-center space-y-6">
            <div className="bg-white p-4 rounded-3xl shadow-[0_0_50px_rgba(255,255,255,0.2)]">
              <QrCode size={180} className="text-black" />
            </div>
            <div className="text-center space-y-1">
              <p className="text-white font-bold uppercase tracking-widest text-sm">Scan to Follow</p>
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Available on all platforms</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mt-20">
        <HandButton 
          id="btn-final" 
          onClick={() => setStep(KioskStep.FINAL)}
          className="px-20 py-6"
        >
          Complete Experience
        </HandButton>
      </div>
    </div>
  );
};
