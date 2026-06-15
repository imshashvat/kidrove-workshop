import { Users, Clock, Monitor, Tag, CalendarDays, Layers, ChevronRight } from 'lucide-react';

const details = [
  { icon: <Users size={24} className="text-white" />, label: 'Age Group',     value: '8 – 14 Years',   sub: 'Perfect for beginners' },
  { icon: <Clock size={24} className="text-white" />, label: 'Duration',      value: '4 Weeks',         sub: '20 live sessions total' },
  { icon: <Monitor size={24} className="text-white" />, label: 'Mode',        value: 'Online 🌐',       sub: 'From anywhere in India' },
  { icon: <Tag size={24} className="text-white" />, label: 'Workshop Fee',    value: '₹2,999',          sub: 'Early bird: ₹2,499' },
  { icon: <CalendarDays size={24} className="text-white" />, label: 'Starts', value: '15 July 2026',    sub: 'Mon – Fri, 5–6:30 PM IST' },
  { icon: <Layers size={24} className="text-white" />, label: 'Seats Left',   value: 'Only 24 Left!',   sub: 'Hurry — filling fast' },
];

export default function WorkshopDetails() {
  return (
    <section id="details" className="py-14" style={{ background: '#F3F4F6' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* ── Section header (Kidrove style: big bold black, subtitle gray) ── */}
        <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
          <div>
            <h2 className="kr-section-title mb-2">Workshop at a Glance</h2>
            <p style={{ color: '#6B7280' }} className="text-base">
              Everything you need to know about the AI &amp; Robotics Summer Workshop.
            </p>
          </div>
          <button
            id="details-enroll-link"
            onClick={() => document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-1 font-semibold text-sm cursor-pointer hover:underline"
            style={{ color: '#7C3AED' }}
          >
            Register Now <ChevronRight size={16} />
          </button>
        </div>

        {/* ── 3-col card grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {details.map((item, i) => (
            <div
              key={i}
              className="kr-card p-6 flex items-start gap-4 fade-up"
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              {/* Purple icon box */}
              <div className="kr-icon-box flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest mb-0.5"
                   style={{ color: '#9CA3AF' }}>
                  {item.label}
                </p>
                <p className="text-xl font-extrabold" style={{ color: '#111827' }}>
                  {item.value}
                </p>
                <p className="text-xs mt-0.5" style={{ color: '#6B7280' }}>
                  {item.sub}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Early bird banner (Kidrove uses these announcement strips) ── */}
        <div
          className="mt-8 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-5"
          style={{ background: '#7C3AED' }}
        >
          <div>
            <p className="font-extrabold text-white text-lg mb-1">
              🎁 Early Bird Discount — Save ₹500!
            </p>
            <p className="text-purple-200 text-sm">
              Register before 30 June 2026. Use code <strong className="text-white">SUMMER500</strong> at checkout.
            </p>
          </div>
          <button
            id="details-grab-spot"
            onClick={() => document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex-shrink-0 bg-white font-bold text-sm px-8 py-3 rounded-full hover:bg-purple-50 transition-colors cursor-pointer"
            style={{ color: '#7C3AED' }}
          >
            Grab Your Spot →
          </button>
        </div>
      </div>
    </section>
  );
}
