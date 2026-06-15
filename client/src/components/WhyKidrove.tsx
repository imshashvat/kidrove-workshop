import { Shield, Users, Star, Headphones, Monitor, Smartphone } from 'lucide-react';

const features = [
  {
    icon: <Shield size={26} className="text-white" />,
    title: 'Expert-Curated Curriculum',
    desc: 'Every lesson is carefully vetted by industry AI professionals to ensure quality, safety, and maximum learning for your child.',
  },
  {
    icon: <Users size={26} className="text-white" />,
    title: 'Small Batch Sizes',
    desc: 'Maximum 25 students per batch with dedicated mentors. Your child gets personal attention throughout the 4-week program.',
  },
  {
    icon: <Star size={26} className="text-white" />,
    title: 'Recognised Certificate',
    desc: 'Kidrove completion certificates are recognised by schools and competitions. Shareable on LinkedIn and school portfolios.',
  },
  {
    icon: <Headphones size={26} className="text-white" />,
    title: '24/7 Doubt Support',
    desc: 'WhatsApp support group with mentors available 24/7. No question goes unanswered — even after class hours.',
  },
  {
    icon: <Monitor size={26} className="text-white" />,
    title: 'Session Recordings',
    desc: 'All live sessions are recorded. Students get lifetime access to all recordings and course materials even after the workshop.',
  },
  {
    icon: <Smartphone size={26} className="text-white" />,
    title: 'Zero Install Required',
    desc: 'Everything runs in Chrome. No downloads, no installations, no special hardware. Just a laptop and internet connection.',
  },
];

export default function WhyKidrove() {
  return (
    <section id="why" className="py-14" style={{ background: '#F3F4F6' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Header — exactly like Kidrove "Why Families Love Us" */}
        <div className="text-center mb-10">
          <h2 className="kr-section-title mb-3">Why Families Love Us</h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: '#6B7280' }}>
            Discover why hundreds of Indian families trust Kidrove to give their
            children a head-start in the age of Artificial Intelligence.
          </p>
        </div>

        {/* 3-col cards — white cards with purple icon boxes (exact Kidrove style) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              className="kr-card p-6 fade-up"
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              {/* Purple square icon — exact Kidrove pattern */}
              <div className="kr-icon-box mb-5">
                {f.icon}
              </div>
              <h3 className="font-extrabold text-base mb-2" style={{ color: '#111827' }}>
                {f.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: '#6B7280' }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
