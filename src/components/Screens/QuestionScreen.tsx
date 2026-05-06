import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useKiosk } from '../../context/KioskContext';
import { KioskStep } from '../../types';
import { QUESTIONS } from '../../constants';
import { GestureSlider } from '../Shared/GestureSlider';
import { HandButton } from '../Shared/HandButton';
import { ArrowRight } from 'lucide-react';

export const QuestionScreen: React.FC = () => {
  const { setStep, setPreferences } = useKiosk();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [values, setValues] = useState<Record<string, number>>({});

  const currentQuestion = QUESTIONS[currentIndex];

  const handleSliderChange = React.useCallback((val: number) => {
    setValues(prev => ({ ...prev, [currentQuestion.id]: val }));
  }, [currentQuestion.id]);

  const handleNext = () => {
    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setPreferences(prev => ({ ...prev, responses: values }));
      setStep(KioskStep.RECOMMENDING);
    }
  };

  return (
    <div className="h-full flex flex-col p-12 max-w-5xl mx-auto w-full justify-center">
      <motion.div 
        key={currentIndex}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-16"
      >
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <span className="px-3 py-1 bg-[#ff1e1e] text-white text-[10px] font-bold tracking-widest uppercase rounded">
              Phase {currentIndex + 1}
            </span>
            <div className="flex-1 h-[1px] bg-[#ff1e1e]/30" />
            <span className="text-[10px] text-white/40 font-mono tracking-[0.2em] italic">
              SEGMENT_0{currentIndex + 1} / 0{QUESTIONS.length}
            </span>
          </div>
          <h2 className="text-7xl font-black text-white tracking-tight leading-none uppercase italic">
            {currentQuestion.text}
          </h2>
        </div>

        <GestureSlider
          label="Preference Factor"
          value={values[currentQuestion.id] || 0.5}
          onChange={handleSliderChange}
        />

        <div className="flex justify-end pt-12">
          <HandButton 
            id="btn-next" 
            onClick={handleNext}
            className="flex items-center space-x-3 px-12 py-6"
          >
            <span className="font-black uppercase tracking-[0.2em] text-sm">
              {currentIndex === QUESTIONS.length - 1 ? 'Compute Results' : 'Advance Stage'}
            </span>
            <ArrowRight size={20} />
          </HandButton>
        </div>
      </motion.div>
    </div>
  );
};
