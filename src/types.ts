/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export enum KioskStep {
  ATTRACT = 'attract',
  INTRO = 'intro',
  GENRE_SELECTION = 'genreSelection',
  QUESTIONS = 'questions',
  RECOMMENDING = 'recommending',
  RESULTS = 'results',
  SOCIAL = 'social',
  FINAL = 'final'
}

export type Genre = 'Horror' | 'Comedy' | 'Sports' | 'Thriller' | 'Adventure' | 'Romance';

export interface UserPreferences {
  selectedGenre: Genre | null;
  responses: Record<string, number>; // 0 to 1 scale
  interactionStartTime: number;
}

export interface Recommendation {
  title: string;
  type: 'Movie' | 'Event' | 'Workshop';
  description: string;
  imagePlaceholder?: string;
}

export interface HandLandmark {
  x: number;
  y: number;
  z: number;
}

export interface GestureState {
  cursorPos: { x: number; y: number };
  isPinching: boolean;
  isThumbsUp: boolean;
  isOpenHand: boolean;
  activeHoverId: string | null;
  hoverProgress: number; // 0 to 1
}

export interface AnalyticsData {
  genre: Genre;
  averageResponse: number;
  duration: number;
  timestamp: any;
}
