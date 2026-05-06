/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Genre } from './types.ts';
import { Ghost, Laugh, Trophy, Skull, Mountain, Heart } from 'lucide-react';

export const GENRES: { id: Genre; label: string; icon: any; description: string }[] = [
  { id: 'Horror', label: 'Horror', icon: Ghost, description: 'Chilling tales that keep you on edge.' },
  { id: 'Comedy', label: 'Comedy', icon: Laugh, description: 'Laughter is the best cultural bridge.' },
  { id: 'Sports', label: 'Sports', icon: Trophy, description: 'The thrill of competition and glory.' },
  { id: 'Thriller', label: 'Thriller', icon: Skull, description: 'Mystery and suspense around every corner.' },
  { id: 'Adventure', label: 'Adventure', icon: Mountain, description: 'Journey into the unknown and beyond.' },
  { id: 'Romance', label: 'Romance', icon: Heart, description: 'Stories of heart, soul, and connection.' }
];

export const QUESTIONS = [
  { id: 'duration', text: 'I enjoy long, epic movies over 3 hours.' },
  { id: 'speed', text: 'I prefer fast-paced short stories.' },
  { id: 'breaks', text: 'I enjoy intermission breaks during films.' },
  { id: 'social', text: 'I like social, interactive movie experiences.' }
];

export const THEME = {
  colors: {
    primary: '#FF1E1E', // Sharp Cinematic Red
    accent: '#FACC15',  // Yellow
    success: '#22C55E', // Green
    background: '#050000', // Deepest Black
    glass: 'rgba(255, 255, 255, 0.05)',
  },
  animation: {
    hoverDuration: 2000, // 2 seconds for selection
  }
};
