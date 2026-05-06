import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { KioskStep, UserPreferences, Recommendation, GestureState } from '../types';

interface KioskContextType {
  step: KioskStep;
  setStep: (step: KioskStep) => void;
  preferences: UserPreferences;
  setPreferences: React.Dispatch<React.SetStateAction<UserPreferences>>;
  recommendations: Recommendation[];
  setRecommendations: (recs: Recommendation[]) => void;
  gesture: GestureState;
  setGesture: React.Dispatch<React.SetStateAction<GestureState>>;
  resetKiosk: () => void;
}

const initialPreferences: UserPreferences = {
  selectedGenre: null,
  responses: {},
  interactionStartTime: 0
};

const initialGesture: GestureState = {
  cursorPos: { x: 0.5, y: 0.5 },
  isPinching: false,
  isThumbsUp: false,
  isOpenHand: true,
  activeHoverId: null,
  hoverProgress: 0
};

const KioskContext = createContext<KioskContextType | undefined>(undefined);

export const KioskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [step, setStep] = useState<KioskStep>(KioskStep.ATTRACT);
  const [preferences, setPreferences] = useState<UserPreferences>(initialPreferences);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [gesture, setGesture] = useState<GestureState>(initialGesture);

  const resetKiosk = useCallback(() => {
    setStep(KioskStep.ATTRACT);
    setPreferences({ ...initialPreferences, interactionStartTime: Date.now() });
    setRecommendations([]);
    setGesture(initialGesture);
  }, []);

  const value = useMemo(() => ({
    step, setStep,
    preferences, setPreferences,
    recommendations, setRecommendations,
    gesture, setGesture,
    resetKiosk
  }), [step, preferences, recommendations, gesture, resetKiosk]);

  return (
    <KioskContext.Provider value={value}>
      {children}
    </KioskContext.Provider>
  );
};

export const useKiosk = () => {
  const context = useContext(KioskContext);
  if (!context) throw new Error('useKiosk must be used within a KioskProvider');
  return context;
};
