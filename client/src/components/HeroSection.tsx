import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

const pills = [
  'Workshop Details',
  'Learning Outcomes',
  'FAQ',
  'Register Now',
];

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState(0);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const tabTargets = ['details', 'outcomes', 'faq', 'register'];

  return (
    <section className="bg-white">
      {/* ── Hero image ── */}
      <div className="relative w-full overflow-hidden" style={{ maxHeight: 520 }}>
        <img
          src="/hero.png"
          alt="AI & Robotics Summer Workshop — Kids learning to code and build robots"
          className="w-full object-cover object-center"
          style={{ maxHeight: 520 }}
          width={1440}
          height={520}
        />

        {/* Gradient overlay for text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 50%, transparent 100%)',
          }}
        />

        {/* Hero text overlay */}
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 w-full">
            <div className="max-w-xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-amber-400 text-amber-900 font-bold text-xs px-3 py-1.5 rounded-full mb-4">
                🤖 Summer 2026 — Registration Open
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4 drop-shadow-lg">
                AI &amp; Robotics<br />
                <span className="text-amber-300">Summer Workshop</span>
              </h1>
              <p className="text-white/90 text-base sm:text-lg mb-6 leading-relaxed max-w-md drop-shadow">
                4-week live online program for kids aged 8–14. Build chatbots,
                program robots, and earn a certificate.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  id="hero-enroll-btn"
                  onClick={() => scrollTo('register')}
                  className="kr-btn-primary text-base px-8 py-3 shadow-xl cursor-pointer"
                >
                  Enroll Now →
                </button>
                <button
                  id="hero-details-btn"
                  onClick={() => scrollTo('details')}
                  className="bg-white/20 backdrop-blur-sm text-white font-bold text-base px-8 py-3 rounded-full border-2 border-white/50 hover:bg-white/30 transition-all cursor-pointer"
                >
                  Know More
                </button>
              </div>

              {/* Trust row */}
              <div className="flex flex-wrap gap-4 mt-6 text-white/80 text-sm">
                {['✓ 500+ students', '✓ Live classes daily', '✓ Certificate included'].map((t) => (
                  <span key={t} className="font-semibold drop-shadow">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Category pill row (exactly like Kidrove) ── */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto flex items-center gap-3 py-3 overflow-x-auto scrollbar-hide">
          {pills.map((pill, i) => (
            <button
              key={pill}
              id={`pill-${i}`}
              onClick={() => {
                setActiveTab(i);
                scrollTo(tabTargets[i]);
              }}
              className={`kr-pill flex-shrink-0 ${activeTab === i ? 'active' : ''}`}
            >
              {activeTab === i && <ChevronRight size={14} className="inline mr-1" />}
              {pill}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
