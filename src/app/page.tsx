'use client';

import Link from 'next/link';
import { useAuth } from '@/components/auth/AuthProvider';
import { quotes } from '@/data/phrases';
import { useEffect, useState } from 'react';

export default function Home() {
  const { user, loading } = useAuth();
  const [quote, setQuote] = useState(quotes[0]);

  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-lg z-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-red-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg font-jp">日</span>
            </div>
            <span className="font-semibold text-lg">
              Nihongo <span className="text-gray-500 font-normal">100</span>
            </span>
          </div>

          <nav className="flex items-center gap-4">
            {loading ? (
              <div className="h-10 w-24 bg-gray-200 rounded-lg animate-pulse" />
            ) : user ? (
              <Link
                href="/learn"
                className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl transition-colors"
              >
                Continue Learning
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  href="/signup"
                  className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl transition-colors"
                >
                  Get Started
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="pt-24">
        <div className="max-w-3xl mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
            Learn <span className="text-red-600 font-jp">日本語</span>
            <br />
            The Smart Way
          </h1>
          <p className="text-xl text-gray-600 max-w-xl mx-auto mb-10">
            Master 100 essential Japanese phrases using spaced repetition,
            active recall, and speech practice. Built on the science of how we
            actually learn.
          </p>

          <Link
            href={user ? '/learn' : '/signup'}
            className="inline-flex items-center gap-3 px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-2xl transition-all shadow-lg shadow-red-600/30 hover:shadow-xl hover:shadow-red-600/40 hover:-translate-y-0.5"
          >
            Start Learning
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>

        {/* Quote Card */}
        <div className="max-w-2xl mx-auto px-6 pb-20">
          <div className="bg-gray-100 rounded-2xl p-8 border-l-4 border-red-600">
            <p className="text-lg text-gray-800 italic mb-4">
              &ldquo;{quote.text}&rdquo;
            </p>
            <p className="text-sm text-gray-600 font-medium">
              &mdash; {quote.source}
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="bg-white border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-6 py-20">
            <h2 className="text-3xl font-bold text-center mb-4">
              The Science of Learning
            </h2>
            <p className="text-gray-600 text-center mb-12">
              Evidence-based methods for lasting memory
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: '📉',
                  title: 'Forgetting Curve',
                  description:
                    'Without review, we forget 70% of new information within 24 hours. Our system schedules reviews at optimal intervals to combat this natural decay.',
                },
                {
                  icon: '🔄',
                  title: 'Spaced Repetition',
                  description:
                    'By reviewing material at increasing intervals, we strengthen memory traces and move information from short-term to long-term memory efficiently.',
                },
                {
                  icon: '🧠',
                  title: 'Active Recall',
                  description:
                    'Testing yourself is more effective than passive review. Each time you retrieve information, you strengthen the neural pathways for that memory.',
                },
                {
                  icon: '🗣️',
                  title: 'Speech Practice',
                  description:
                    'Speaking activates motor memory and reinforces learning through multiple senses. Pronunciation practice makes phrases stick better.',
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="bg-gray-50 p-6 rounded-2xl hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
                      {feature.icon}
                    </span>
                    <h3 className="text-lg font-semibold">{feature.title}</h3>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-gray-200 py-8">
          <div className="max-w-5xl mx-auto px-6 text-center text-gray-500 text-sm">
            <p>Built with science, designed for learners.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
