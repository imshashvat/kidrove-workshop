import { CheckCircle2, ChevronRight } from 'lucide-react';

const outcomes = [
  {
    emoji: '🤖',
    title: 'Build Your First AI Chatbot',
    desc: 'Design, train, and deploy a conversational AI chatbot from scratch using beginner-friendly no-code and low-code tools.',
  },
  {
    emoji: '🐍',
    title: 'Program Robots with Python',
    desc: 'Progress from block-based coding to writing real Python scripts that control robotic simulations and hardware.',
  },
  {
    emoji: '🧠',
    title: 'Understand Machine Learning',
    desc: 'Learn how computers learn from data — explore classification, prediction, and simple neural networks through visual demos.',
  },
  {
    emoji: '🚀',
    title: 'Complete 3 Real-World Projects',
    desc: 'Ship a portfolio of mini-projects: a smart image classifier, a voice assistant, and an obstacle-avoidance robot sim.',
  },
  {
    emoji: '🏆',
    title: 'Earn a Kidrove Certificate',
    desc: 'Receive an industry-recognised Kidrove completion certificate — shareable on LinkedIn and for school portfolios.',
  },
  {
    emoji: '🌐',
    title: 'Join a Global Community',
    desc: 'Connect with 500+ young innovators, participate in monthly hackathons, and showcase your work to mentors.',
  },
];

const stats = [
  { value: '500+', label: 'Students Graduated' },
  { value: '3',    label: 'Projects Built'     },
  { value: '20+',  label: 'Live Sessions'       },
  { value: '4.9★', label: 'Average Rating'      },
];

export default function LearningOutcomes() {
  return (
    <section id="outcomes" className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* ── Header ── */}
        <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
          <div>
            <h2 className="kr-section-title mb-2">What Your Child Will Learn</h2>
            <p style={{ color: '#6B7280' }} className="text-base">
              6 transformative skills — designed by industry experts, delivered by passionate educators.
            </p>
          </div>
          <button
            id="outcomes-enroll-link"
            onClick={() => document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-1 font-semibold text-sm cursor-pointer hover:underline"
            style={{ color: '#7C3AED' }}
          >
            See Full Curriculum <ChevronRight size={16} />
          </button>
        </div>

        {/* ── Outcome cards (white, rounded, Kidrove-style) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {outcomes.map((item, i) => (
            <div
              key={i}
              className="kr-card p-6 fade-up"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              {/* Emoji icon in a light colored box */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-4"
                style={{ background: '#F5F3FF' }}
              >
                {item.emoji}
              </div>

              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 size={17} style={{ color: '#22C55E' }} className="flex-shrink-0" />
                <h3 className="font-bold text-sm" style={{ color: '#111827' }}>
                  {item.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: '#6B7280' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* ── Stats row ── */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div
              key={i}
              className="kr-card text-center py-6 px-4"
            >
              <p
                className="text-3xl font-extrabold mb-1"
                style={{ color: '#7C3AED' }}
              >
                {s.value}
              </p>
              <p className="text-sm font-medium" style={{ color: '#6B7280' }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
