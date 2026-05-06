/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { KioskProvider, useKiosk } from './context/KioskContext';
import { KioskStep } from './types';

// Components
import { HandTracker } from './components/HandTracking/HandTracker';
import { Cursor } from './components/HandTracking/Cursor';
import { WaveBackground } from './components/Shared/WaveBackground';

// Screens
import { AttractScreen } from './components/Screens/AttractScreen';
import { IntroScreen } from './components/Screens/IntroScreen';
import { GenreScreen } from './components/Screens/GenreScreen';
import { QuestionScreen } from './components/Screens/QuestionScreen';
import { ResultScreen } from './components/Screens/ResultScreen';
import { SocialScreen } from './components/Screens/SocialScreen';
import { FinalScreen } from './components/Screens/FinalScreen';

const KioskRouter: React.FC = () => {
  const { step, gesture } = useKiosk();

  const renderScreen = () => {
    switch (step) {
      case KioskStep.ATTRACT: return <AttractScreen />;
      case KioskStep.INTRO: return <IntroScreen />;
      case KioskStep.GENRE_SELECTION: return <GenreScreen />;
      case KioskStep.QUESTIONS: return <QuestionScreen />;
      case KioskStep.RECOMMENDING:
      case KioskStep.RESULTS: return <ResultScreen />;
      case KioskStep.SOCIAL: return <SocialScreen />;
      case KioskStep.FINAL: return <FinalScreen />;
      default: return <AttractScreen />;
    }
  };

  return (
    <main className="relative w-screen h-screen overflow-hidden text-white font-sans selection:bg-[#ff1e1e]">
      <WaveBackground />
      <HandTracker />
      <Cursor />

      {/* Persistent Kiosk Header */}
      <header className="fixed top-0 left-0 right-0 z-[60] px-12 py-8 flex justify-between items-end pointer-events-none">
      </header>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, scale: 1, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: 1, filter: 'blur(10px)' }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-10 w-full h-full pt-32 pb-32"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      {/* Footer Instruction Bar */}
      <footer className="fixed bottom-0 left-0 right-0 z-[60] px-12 py-10 bg-gradient-to-t from-black to-transparent flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-12">
          <div className={`flex items-center gap-3 transition-opacity duration-500 ${step === KioskStep.GENRE_SELECTION ? 'opacity-100' : 'opacity-40'}`}>
            <div className="w-8 h-8 rounded border border-white/30 flex items-center justify-center font-mono text-[10px]">01</div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#ff1e1e]">Select</div>
              <div className="text-[10px] text-white/60 uppercase tracking-widest">Hover for 2s</div>
            </div>
          </div>
          <div className={`flex items-center gap-3 transition-opacity duration-500 ${step === KioskStep.QUESTIONS ? 'opacity-100' : 'opacity-40'}`}>
            <div className="w-8 h-8 rounded border border-white/30 flex items-center justify-center font-mono text-[10px]">02</div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest">Adjust</div>
              <div className="text-[10px] text-white/60 uppercase tracking-widest">Pinch to drag</div>
            </div>
          </div>
          <div className={`flex items-center gap-3 transition-opacity duration-500 ${step === KioskStep.FINAL ? 'opacity-100' : 'opacity-40'}`}>
            <div className="w-8 h-8 rounded border border-white/30 flex items-center justify-center font-mono text-[10px]">03</div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest">Finish</div>
              <div className="text-[10px] text-white/60 uppercase tracking-widest">Thumbs up</div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-[10px] text-white/40 uppercase tracking-widest">AI Engine</div>
            <div className="text-xs font-bold uppercase tracking-tight">Gemini-Pro Connected</div>
          </div>
          <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
            <div className="w-2 h-2 bg-[#ff1e1e] rounded-full animate-ping"></div>
          </div>
        </div>
      </footer>

      {/* Cinematic Border Overlay */}
      <div className="fixed inset-0 pointer-events-none border-[32px] border-black/20 z-40" />
    </main>
  );
};

export default function App() {
  return (
    <KioskProvider>
      <KioskRouter />
    </KioskProvider>
  );
}

