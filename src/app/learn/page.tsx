'use client';

import { useState, useEffect, useCallback } from 'react';
import { Header } from '@/components/ui/Header';
import { Flashcard } from '@/components/learn/Flashcard';
import { phrases } from '@/data/phrases';
import { Rating, LearningStats } from '@/types';
import { useAuth } from '@/components/auth/AuthProvider';
import { createClient } from '@/lib/supabase/client';

export default function LearnPage() {
  const { user } = useAuth();
  const supabase = createClient();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [mastered, setMastered] = useState<Set<number>>(new Set());
  const [learning, setLearning] = useState<Set<number>>(new Set());
  const [stats, setStats] = useState<LearningStats>({
    newToday: 10,
    toReview: 0,
    mastered: 0,
    streak: 0,
  });
  const [loading, setLoading] = useState(true);

  // Load progress from Supabase or localStorage
  useEffect(() => {
    async function loadProgress() {
      if (user) {
        // Load from Supabase
        const { data: progressData } = await supabase
          .from('user_progress')
          .select('*')
          .eq('user_id', user.id);

        const { data: statsData } = await supabase
          .from('user_stats')
          .select('*')
          .eq('user_id', user.id)
          .single();

        if (progressData) {
          const masteredSet = new Set<number>();
          const learningSet = new Set<number>();

          progressData.forEach((p) => {
            if (p.status === 'mastered') masteredSet.add(p.phrase_id);
            else if (p.status === 'learning') learningSet.add(p.phrase_id);
          });

          setMastered(masteredSet);
          setLearning(learningSet);
        }

        if (statsData) {
          setStats((prev) => ({
            ...prev,
            streak: statsData.streak || 0,
            mastered: mastered.size,
          }));
        }
      } else {
        // Load from localStorage
        try {
          const savedMastered = localStorage.getItem('nihongo100_mastered');
          const savedLearning = localStorage.getItem('nihongo100_learning');
          const savedStreak = localStorage.getItem('nihongo100_streak');

          if (savedMastered) setMastered(new Set(JSON.parse(savedMastered)));
          if (savedLearning) setLearning(new Set(JSON.parse(savedLearning)));
          if (savedStreak) setStats((prev) => ({ ...prev, streak: parseInt(savedStreak) }));
        } catch (e) {
          console.warn('Error loading progress:', e);
        }
      }
      setLoading(false);
    }

    loadProgress();
  }, [user, supabase, mastered.size]);

  // Update stats when mastered/learning changes
  useEffect(() => {
    setStats((prev) => ({
      ...prev,
      mastered: mastered.size,
      toReview: learning.size,
      newToday: Math.max(0, 10 - mastered.size - learning.size),
    }));
  }, [mastered.size, learning.size]);

  // Save progress
  const saveProgress = useCallback(async () => {
    if (user) {
      // Save to Supabase
      const updates = Array.from(mastered).map((id) => ({
        user_id: user.id,
        phrase_id: id,
        status: 'mastered' as const,
      }));

      const learningUpdates = Array.from(learning).map((id) => ({
        user_id: user.id,
        phrase_id: id,
        status: 'learning' as const,
      }));

      await supabase.from('user_progress').upsert([...updates, ...learningUpdates], {
        onConflict: 'user_id,phrase_id',
      });

      await supabase
        .from('user_stats')
        .update({
          streak: stats.streak,
          last_study_date: new Date().toISOString().split('T')[0],
          total_reviews: stats.mastered + stats.toReview,
        })
        .eq('user_id', user.id);
    } else {
      // Save to localStorage
      localStorage.setItem('nihongo100_mastered', JSON.stringify([...mastered]));
      localStorage.setItem('nihongo100_learning', JSON.stringify([...learning]));
      localStorage.setItem('nihongo100_streak', stats.streak.toString());
    }
  }, [user, mastered, learning, stats.streak, stats.mastered, stats.toReview, supabase]);

  const handleRate = useCallback((rating: Rating) => {
    const phraseId = phrases[currentIndex].id;

    if (rating >= 3) {
      setMastered((prev) => new Set(prev).add(phraseId));
      setLearning((prev) => {
        const next = new Set(prev);
        next.delete(phraseId);
        return next;
      });
    } else {
      setLearning((prev) => new Set(prev).add(phraseId));
    }

    // Move to next card
    setCurrentIndex((prev) => (prev + 1) % phrases.length);

    // Save progress (debounced in production)
    saveProgress();
  }, [currentIndex, saveProgress]);

  const progress = Math.round((mastered.size / phrases.length) * 100);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header progress={0} />
        <main className="pt-24 px-6">
          <div className="max-w-lg mx-auto animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/2 mx-auto mb-8" />
            <div className="h-80 bg-gray-200 rounded-2xl" />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header progress={progress} />

      <main className="pt-24 px-6 pb-12">
        {/* Stats Bar */}
        <div className="max-w-lg mx-auto mb-8">
          <div className="flex justify-center gap-8 bg-white rounded-xl p-5 shadow-sm">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{stats.newToday}</div>
              <div className="text-xs text-gray-500 uppercase tracking-wide">New Today</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{stats.toReview}</div>
              <div className="text-xs text-gray-500 uppercase tracking-wide">To Review</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{stats.mastered}</div>
              <div className="text-xs text-gray-500 uppercase tracking-wide">Mastered</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{stats.streak}</div>
              <div className="text-xs text-gray-500 uppercase tracking-wide">Day Streak</div>
            </div>
          </div>
        </div>

        {/* Flashcard */}
        <Flashcard phrase={phrases[currentIndex]} onRate={handleRate} />
      </main>
    </div>
  );
}
