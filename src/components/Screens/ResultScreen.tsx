import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useKiosk } from '../../context/KioskContext';
import { KioskStep, Recommendation } from '../../types';
import { getRecommendations } from '../../lib/gemini';
import { logAnalytics } from '../../lib/firebase';
import { HandButton } from '../Shared/HandButton';
import { Sparkles, Ticket, Users, GraduationCap } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ResultScreen: React.FC = () => {
  const { step, setStep, preferences, recommendations, setRecommendations } = useKiosk();
  const [loading, setLoading] = useState(true);
  const [analysisText, setAnalysisText] = useState("Initializing neural mesh...");

  useEffect(() => {
    if (step === KioskStep.RECOMMENDING) {
      const fetchResults = async () => {
        const texts = [
          "Decoding your cultural DNA...",
          "Searching the VanBeresteyn archives...",
          "Mapping your cinematic preferences...",
          "Synthesizing the perfect experience..."
        ];
        
        let i = 0;
        const interval = setInterval(() => {
          setAnalysisText(texts[i % texts.length]);
          i++;
        }, 800);

        const recs = await getRecommendations(preferences);
        setRecommendations(recs);
        setLoading(false);
        clearInterval(interval);
        setStep(KioskStep.RESULTS);

        // Analytics
        const responseValues: number[] = Object.values(preferences.responses);
        const averageResponse = responseValues.length > 0 
          ? responseValues.reduce((a, b) => a + b, 0) / responseValues.length 
          : 0;

        logAnalytics({
          genre: preferences.selectedGenre!,
          averageResponse,
          duration: (Date.now() - preferences.interactionStartTime) / 1000
        });

        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#DC2626', '#FACC15', '#FFFFFF']
        });
      };

      fetchResults();
    }
  }, [step]);

  if (loading) {
    return (
      <div className="h-full flex flex-col items-center justify-center space-y-12">
        <div className="relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="w-48 h-48 rounded-full border-b-4 border-red-600 border-t-4 border-transparent"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles className="text-red-600 animate-pulse" size={48} />
          </div>
        </div>
        <div className="space-y-4 text-center">
          <h2 className="text-3xl font-black text-white uppercase tracking-widest">{analysisText}</h2>
          <div className="flex justify-center space-x-2">
            {[0, 1, 2].map(i => (
              <motion.div
                key={i}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                className="w-2 h-2 bg-red-600 rounded-full"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col p-12 max-w-7xl mx-auto w-full overflow-y-auto custom-scrollbar">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <span className="text-[#ff1e1e] font-bold tracking-[0.4em] uppercase text-[10px] border border-[#ff1e1e] px-4 py-1 rounded-full">
            Synthesis Complete
        </span>
        <h2 className="text-8xl font-black text-white uppercase tracking-tighter mt-6 italic leading-none">
            YOUR <span className="text-[#ff1e1e]">CINEMATIC</span> MATCHES
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {recommendations.map((rec, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="group relative flex flex-col bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden backdrop-blur-xl transition-all duration-500 hover:border-[#ff1e1e]/50 hover:-translate-y-2 hover:bg-white/10 shadow-2xl"
          >
            <div className="h-44 bg-gradient-to-br from-black/60 to-[#7a0000]/20 p-8 flex items-center justify-center group-hover:from-[#ff1e1e]/20 transition-all duration-700">
              {rec.type === 'Movie' && <Ticket size={56} className="text-[#ff1e1e] opacity-40 group-hover:opacity-80 transition-opacity" />}
              {rec.type === 'Event' && <Users size={56} className="text-[#ff1e1e] opacity-40 group-hover:opacity-80 transition-opacity" />}
              {rec.type === 'Workshop' && <GraduationCap size={56} className="text-[#ff1e1e] opacity-40 group-hover:opacity-80 transition-opacity" />}
            </div>
            
            <div className="p-10 space-y-4 flex-1 flex flex-col">
              <div className="flex justify-between items-start gap-4">
                <h3 className="text-2xl font-black text-white uppercase tracking-tight leading-none italic">{rec.title}</h3>
                <span className="shrink-0 px-3 py-1 bg-[#ff1e1e]/20 text-[#ff1e1e] text-[9px] rounded-full font-black uppercase tracking-widest">{rec.type}</span>
              </div>
              <p className="text-xs text-white/50 leading-relaxed flex-1 font-medium italic">
                "{rec.description}"
              </p>
              
              <HandButton id={`rec-btn-${i}`} className="w-full py-4 text-[10px] uppercase font-black tracking-[0.2em] border-[#ff1e1e]/30">
                Explore Content
              </HandButton>
            </div>

            {/* Accent Corner */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#ff1e1e]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
        ))}
      </div>

      <div className="flex justify-center pb-12">
        <HandButton 
          id="btn-social" 
          onClick={() => setStep(KioskStep.SOCIAL)}
          className="px-16 py-7 text-sm font-black uppercase tracking-[0.4em] italic shadow-[0_0_40px_rgba(255,30,30,0.15)]"
        >
          Enter the Community
        </HandButton>
      </div>
    </div>
  );
};
