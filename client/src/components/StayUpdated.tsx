/* ─── Stay Updated bar (Kidrove-style sticky announcement) ───── */
export default function StayUpdated() {
  return (
    <section id="stay-updated" className="py-12" style={{ background: '#FFF7ED' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="rounded-2xl overflow-hidden shadow-xl border border-purple-100" style={{ background: 'linear-gradient(135deg, #7C3AED 0%, #A855F7 50%, #EC4899 100%)' }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            
            {/* Left: Content and Email input */}
            <div className="lg:col-span-7 px-8 py-12 flex flex-col justify-center">
              <div className="text-center md:text-left">
                <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
                  <span className="text-2xl">📬</span>
                  <span className="text-white font-extrabold text-xl">Stay Updated</span>
                </div>
                <p className="text-purple-100 text-sm leading-relaxed max-w-md">
                  Get early-bird alerts, new batch announcements, and exclusive workshop
                  discounts delivered straight to your inbox.
                </p>
                <div className="flex flex-wrap gap-3 mt-4 justify-center md:justify-start text-xs text-purple-200 font-medium">
                  {['✓ No spam ever', '✓ Unsubscribe any time', '✓ 2,000+ parents subscribed'].map(t => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>

              {/* Email row */}
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <input
                  id="stay-updated-email"
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 min-w-0 px-4 py-3 rounded-xl text-sm outline-none"
                  style={{
                    background: 'rgba(255,255,255,0.18)',
                    border: '1.5px solid rgba(255,255,255,0.35)',
                    color: '#fff',
                  }}
                  onFocus={e => (e.currentTarget.style.border = '1.5px solid #fff')}
                  onBlur={e => (e.currentTarget.style.border = '1.5px solid rgba(255,255,255,0.35)')}
                />
                <button
                  id="stay-updated-submit"
                  className="flex-shrink-0 bg-white font-bold text-sm px-6 py-3 rounded-xl transition-colors cursor-pointer"
                  style={{ color: '#7C3AED' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#F5F3FF')}
                  onMouseLeave={e => (e.currentTarget.style.background = '#fff')}
                >
                  Notify Me →
                </button>
              </div>
            </div>

            {/* Right: Framed Newsletter Image */}
            <div className="lg:col-span-5 flex items-center justify-center p-6 sm:p-8 bg-white/5 lg:border-l lg:border-white/10">
              <div className="relative w-full max-w-[320px] aspect-square rounded-2xl overflow-hidden shadow-2xl border border-white/20 hover:scale-[1.02] transition-transform duration-300">
                <img
                  src="/stay-updated.png"
                  alt="Families and children learning together"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
