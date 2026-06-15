import { useState, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'Do I need any prior coding experience?',
    a: 'No prior experience needed at all! This workshop is designed for complete beginners aged 8–14. We start from absolute basics and progressively build up using fun, visual, hands-on methods. Our expert instructors are trained to teach children at every pace.',
  },
  {
    q: 'What equipment or software will my child need?',
    a: 'Just a laptop or desktop PC with the Google Chrome browser. All tools, compilers, and platforms we use are 100% browser-based and completely free — no installations, downloads, or special hardware required. A stable internet connection is needed for live classes.',
  },
  {
    q: 'Will there be live sessions or is it self-paced?',
    a: 'We run live Zoom sessions every weekday (Monday to Friday) for 90 minutes each. All sessions are also recorded and available as replays 24/7, so your child never misses out even if they can\'t attend live on a particular day.',
  },
  {
    q: 'What happens after the workshop ends?',
    a: 'Students receive lifetime access to all recorded sessions, course materials, and project resources. They also receive a verified Kidrove completion certificate as a PDF that\'s shareable on LinkedIn and can be included in school portfolios or competition entries.',
  },
  {
    q: 'Is there a refund if we change our mind?',
    a: 'Yes! We offer a full refund within 3 days of the workshop start date if your child is unsatisfied for any reason — no questions asked. Your family\'s satisfaction is our top priority.',
  },
  {
    q: 'How many students are in each batch?',
    a: 'Each batch has a maximum of 25 students to ensure every child gets personal attention from instructors. Our mentors maintain a low student-to-mentor ratio throughout the program.',
  },
];

function FAQItem({ q, a, isOpen, onToggle, index }: {
  q: string; a: string; isOpen: boolean; onToggle: () => void; index: number;
}) {
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className="kr-card overflow-hidden fade-up"
      style={{
        animationDelay: `${index * 0.07}s`,
        border: isOpen ? '1.5px solid #7C3AED' : '1.5px solid transparent',
      }}
    >
      <button
        id={`faq-btn-${index}`}
        className="w-full text-left flex items-center justify-between gap-4 p-5 cursor-pointer group"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span
          className="font-bold text-sm sm:text-base leading-snug"
          style={{ color: isOpen ? '#7C3AED' : '#111827' }}
        >
          {q}
        </span>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
          style={{
            background: isOpen ? '#7C3AED' : '#F3F4F6',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        >
          <ChevronDown size={16} style={{ color: isOpen ? '#fff' : '#6B7280' }} />
        </div>
      </button>

      {/* Animated content */}
      <div
        ref={contentRef}
        className="accordion-content"
        style={{
          maxHeight: isOpen ? `${contentRef.current?.scrollHeight ?? 400}px` : '0px',
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div className="px-5 pb-5">
          <div className="h-px mb-4" style={{ background: '#E5E7EB' }} />
          <p className="text-sm leading-relaxed" style={{ color: '#374151' }}>
            {a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-14" style={{ background: '#F3F4F6' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="kr-section-title mb-3">Frequently Asked Questions</h2>
          <p style={{ color: '#6B7280' }} className="text-base max-w-xl mx-auto">
            Can't find what you're looking for?{' '}
            <a
              href="mailto:hello@kidrove.com"
              className="font-semibold hover:underline"
              style={{ color: '#7C3AED' }}
            >
              Drop us a message
            </a>
          </p>
        </div>

        {/* FAQ list */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              index={i}
              q={faq.q}
              a={faq.a}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <p className="text-sm mb-4" style={{ color: '#6B7280' }}>
            Still have questions? Our team is available Mon–Sat, 9 AM – 7 PM IST.
          </p>
          <a
            href="mailto:hello@kidrove.com"
            id="faq-email-link"
            className="kr-btn-primary inline-flex items-center gap-2"
          >
            📧 Email Us Directly
          </a>
        </div>
      </div>
    </section>
  );
}
