'use client';

import { useState, useCallback } from 'react';
import { Phrase, Rating } from '@/types';

interface FlashcardProps {
  phrase: Phrase;
  onRate: (rating: Rating) => void;
}

export function Flashcard({ phrase, onRate }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  const handleRate = useCallback((rating: Rating) => {
    onRate(rating);
    setIsFlipped(false);
  }, [onRate]);

  const playAudio = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(phrase.jp);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  }, [phrase.jp]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleFlip();
    }
  }, [handleFlip]);

  const difficultyColors = {
    easy: 'bg-green-100 text-green-700',
    medium: 'bg-orange-100 text-orange-700',
    hard: 'bg-red-100 text-red-700',
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* Card */}
      <div
        className="perspective-1000 mb-8"
        style={{ perspective: '1000px' }}
      >
        <div
          className={`relative w-full min-h-[320px] cursor-pointer flashcard-flip ${
            isFlipped ? 'flipped' : ''
          }`}
          onClick={handleFlip}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="button"
          aria-label="Flashcard - click or press Enter to flip"
        >
          {/* Front */}
          <div className="flashcard-face absolute inset-0 bg-white rounded-2xl shadow-lg p-10 flex flex-col items-center justify-center">
            <span className="absolute top-5 left-5 text-sm text-gray-500 font-medium">
              #{phrase.id}
            </span>
            <span
              className={`absolute top-5 right-5 px-3 py-1 rounded-full text-xs font-semibold uppercase ${
                difficultyColors[phrase.difficulty]
              }`}
            >
              {phrase.difficulty}
            </span>

            <h2 className="text-4xl font-medium text-gray-900 mb-3 font-jp">
              {phrase.jp}
            </h2>
            <p className="text-lg text-gray-500 mb-6">{phrase.romaji}</p>

            <button
              onClick={playAudio}
              className="w-14 h-14 rounded-full border-2 border-gray-200 hover:border-red-500 hover:bg-red-50 flex items-center justify-center transition-colors"
              aria-label="Play pronunciation"
            >
              <svg className="w-6 h-6 text-gray-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
              </svg>
            </button>
          </div>

          {/* Back */}
          <div className="flashcard-face flashcard-back absolute inset-0 bg-white rounded-2xl shadow-lg p-10 flex flex-col items-center justify-center">
            <span className="absolute top-5 left-5 text-sm text-gray-500 font-medium">
              #{phrase.id}
            </span>

            <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
              {phrase.en}
            </h2>

            <div className="bg-gray-100 rounded-xl p-4 w-full max-w-sm">
              <p className="text-gray-900 mb-2 font-jp text-center">{phrase.example_jp}</p>
              <p className="text-gray-600 text-sm text-center">{phrase.example_en}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Rating Buttons */}
      {isFlipped ? (
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => handleRate(1)}
            className="flex-1 max-w-[130px] py-3 px-4 border-2 border-red-200 text-red-600 hover:bg-red-50 hover:border-red-500 rounded-xl font-semibold transition-colors"
          >
            Again
            <span className="block text-xs font-normal text-red-400">&lt;1m</span>
          </button>
          <button
            onClick={() => handleRate(2)}
            className="flex-1 max-w-[130px] py-3 px-4 border-2 border-orange-200 text-orange-600 hover:bg-orange-50 hover:border-orange-500 rounded-xl font-semibold transition-colors"
          >
            Hard
            <span className="block text-xs font-normal text-orange-400">&lt;10m</span>
          </button>
          <button
            onClick={() => handleRate(3)}
            className="flex-1 max-w-[130px] py-3 px-4 border-2 border-green-200 text-green-600 hover:bg-green-50 hover:border-green-500 rounded-xl font-semibold transition-colors"
          >
            Good
            <span className="block text-xs font-normal text-green-400">1d</span>
          </button>
          <button
            onClick={() => handleRate(4)}
            className="flex-1 max-w-[130px] py-3 px-4 border-2 border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-500 rounded-xl font-semibold transition-colors"
          >
            Easy
            <span className="block text-xs font-normal text-blue-400">4d</span>
          </button>
        </div>
      ) : (
        <p className="text-center text-gray-500 text-sm">
          Click the card to reveal the answer
        </p>
      )}
    </div>
  );
}
