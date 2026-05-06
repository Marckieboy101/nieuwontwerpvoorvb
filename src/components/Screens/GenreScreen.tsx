import React from 'react';
import { motion } from 'motion/react';
import { useKiosk } from '../../context/KioskContext';
import { KioskStep, Genre } from '../../types';
import { GENRES } from '../../constants';
import { HandButton } from '../Shared/HandButton';

export const GenreScreen: React.FC = () => {
  const { setStep, setPreferences } = useKiosk();

  const handleSelect = (genre: Genre) => {
    setPreferences(prev => ({ ...prev, selectedGenre: genre }));
    setStep(KioskStep.QUESTIONS);
  };

  return (
    <div className="h-full flex flex-col p-12 max-w-7xl mx-auto w-full">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-12"
      >
        <span className="inline-block px-3 py-1 border border-[#ff1e1e] text-[10px] tracking-[0.2em] font-bold text-[#ff1e1e] rounded-full mb-4 uppercase">
            Step 01 / Selection
        </span>
        <h2 className="text-7xl font-black tracking-tight leading-none uppercase max-w-2xl">
            CHOOSE YOUR <span className="text-[#ff1e1e]">CINEMATIC</span> GENRE
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 flex-1 max-h-[500px]">
        {GENRES.map((genre, i) => (
          <HandButton
            key={genre.id}
            id={`genre-${genre.id}`}
            onClick={() => handleSelect(genre.id)}
            className="group h-full p-8 flex flex-col justify-between items-start text-left"
          >
            <div className="w-12 h-12 bg-[#ff1e1e]/10 group-hover:bg-[#ff1e1e] rounded-lg flex items-center justify-center mb-4 transition-colors">
              <genre.icon size={28} className="text-white" />
            </div>
            
            <div className="mt-auto">
              <h3 className="text-3xl font-black uppercase tracking-tight italic group-hover:text-white">
                {genre.label}
              </h3>
              <p className="text-xs text-white/40 font-medium leading-relaxed mt-1 group-hover:text-white/80 transition-colors">
                {genre.description}
              </p>
            </div>

            <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-8 h-8 rounded-full border-2 border-[#ff1e1e] flex items-center justify-center">
                    <div className="w-3 h-3 bg-[#ff1e1e] rounded-full animate-pulse" />
                </div>
            </div>
          </HandButton>
        ))}
      </div>
    </div>
  );
};
