import { Gift, ChevronRight } from 'lucide-react';

const denominations = ['₹500', '₹1,000', '₹2,000', '₹2,999'];

export default function GiftCard() {
  return (
    <section id="gift-card" className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* ── Left: Gift card mockup container ── */}
          <div className="relative p-6 sm:p-10 rounded-3xl overflow-hidden shadow-xl flex items-center justify-center transition-all duration-300"
               style={{
                 background: 'radial-gradient(circle at top left, #F5F3FF 0%, #EDE9FE 100%)',
                 border: '1.5px solid #E5E7EB'
               }}>
            {/* Decorative soft circles */}
            <div className="absolute -top-16 -right-16 w-36 h-36 rounded-full bg-purple-200/50 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-44 h-44 rounded-full bg-pink-200/40 blur-3xl pointer-events-none" />

            <div className="relative z-10 w-full max-w-[420px] transform hover:scale-[1.02] hover:rotate-[-1deg] transition-all duration-300">
              {/* The gift card image itself */}
              <img
                src="/gift-card.png"
                alt="Kidrove Gift Card"
                className="w-full h-auto rounded-2xl shadow-2xl border border-white/50"
              />
            </div>

            {/* Floating orange badge */}
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full flex items-center justify-center shadow-lg transform rotate-12 hover:scale-105 transition-transform duration-250 pointer-events-none"
                 style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' }}>
              <div className="text-center text-white">
                <p className="font-extrabold text-xs leading-none">GIFT</p>
                <p className="font-extrabold text-[10px] tracking-widest mt-1">CARD</p>
              </div>
            </div>
          </div>

          {/* ── Right: Info ── */}
          <div>
            <div className="inline-flex items-center gap-2 bg-pink-50 text-pink-600 font-bold text-xs px-3 py-1.5 rounded-full mb-4">
              <Gift size={13} /> Perfect Gift for Kids
            </div>
            <h2 className="kr-section-title mb-4">
              Give the Gift of<br />
              <span style={{ color: '#7C3AED' }}>Learning & Creativity</span>
            </h2>
            <p className="text-base mb-6" style={{ color: '#6B7280' }}>
              Not sure which workshop to pick? Gift a Kidrove Gift Card and let the child choose
              their own adventure — AI, Robotics, Coding, Art, and more!
            </p>

            {/* Denomination selector */}
            <div className="mb-6">
              <p className="text-sm font-semibold mb-3" style={{ color: '#374151' }}>Select Amount:</p>
              <div className="flex flex-wrap gap-3">
                {denominations.map((d, i) => (
                  <button
                    key={d}
                    id={`gift-denom-${i}`}
                    className="px-5 py-2.5 rounded-xl font-bold text-sm border-2 transition-all cursor-pointer"
                    style={d === '₹2,999'
                      ? { background: '#7C3AED', color: '#fff', borderColor: '#7C3AED' }
                      : { background: '#fff', color: '#374151', borderColor: '#E5E7EB' }
                    }
                    onMouseEnter={e => {
                      if (d !== '₹2,999') {
                        e.currentTarget.style.borderColor = '#7C3AED';
                        e.currentTarget.style.color = '#7C3AED';
                      }
                    }}
                    onMouseLeave={e => {
                      if (d !== '₹2,999') {
                        e.currentTarget.style.borderColor = '#E5E7EB';
                        e.currentTarget.style.color = '#374151';
                      }
                    }}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Benefits list */}
            <div className="space-y-2 mb-8">
              {[
                'Instantly via email',
                '12 months to book',
                'Can be used multiple times',
                'Valid for all Kidrove workshops & camps',
              ].map(t => (
                <div key={t} className="flex items-center gap-2 text-sm" style={{ color: '#374151' }}>
                  <ChevronRight size={15} style={{ color: '#7C3AED' }} className="flex-shrink-0" />
                  {t}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                id="gift-card-buy-btn"
                onClick={() => document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' })}
                className="kr-btn-pink flex items-center gap-2 px-8 py-3.5 cursor-pointer"
              >
                <Gift size={17} /> Buy Gift Card
              </button>
              <button
                id="gift-card-learn-btn"
                onClick={() => document.getElementById('details')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm border-2 cursor-pointer transition-colors"
                style={{ borderColor: '#7C3AED', color: '#7C3AED', background: '#fff' }}
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
