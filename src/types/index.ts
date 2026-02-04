// Database types
export interface User {
  id: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface UserProgress {
  id: string;
  user_id: string;
  phrase_id: number;
  status: 'new' | 'learning' | 'mastered';
  ease_factor: number;
  interval: number;
  repetitions: number;
  next_review: string | null;
  last_reviewed: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserStats {
  id: string;
  user_id: string;
  streak: number;
  last_study_date: string | null;
  total_reviews: number;
  created_at: string;
  updated_at: string;
}

// Phrase types
export interface Phrase {
  id: number;
  jp: string;
  romaji: string;
  en: string;
  example_jp: string;
  example_en: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

// Learning types
export type Rating = 1 | 2 | 3 | 4; // Again, Hard, Good, Easy

export interface CardState {
  currentIndex: number;
  isFlipped: boolean;
}

export interface LearningStats {
  newToday: number;
  toReview: number;
  mastered: number;
  streak: number;
}

// Auth types
export interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}
