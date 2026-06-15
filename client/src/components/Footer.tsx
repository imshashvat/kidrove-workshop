import { KidroveLogo } from './Navbar';
import { Mail, Globe, MessageCircle } from 'lucide-react';

const quickLinks = [
  { label: 'About Us',        href: '#' },
  { label: 'Blog',            href: '#' },
  { label: 'Contact Us',      href: 'mailto:hello@kidrove.com' },
  { label: 'FAQs',            href: '#faq' },
  { label: 'Partner with Us', href: '#' },
];

const programs = [
  { label: 'AI & Robotics Workshop', href: '#details' },
  { label: 'Coding for Kids',        href: '#' },
  { label: 'Science Explorers Camp', href: '#' },
  { label: 'Math Olympiad Prep',     href: '#' },
];

const categories = [
  { label: 'Afterschool Activities', href: '#' },
  { label: 'Courses & Workshops',    href: '#' },
  { label: 'Summer Camps',           href: '#' },
  { label: 'Birthday Deals',         href: '#' },
];

const socials = [
  { label: 'f',  title: 'Facebook',  href: 'https://www.facebook.com/people/Kidrove/61585051405021/' },
  { label: '𝕏',  title: 'Twitter/X', href: 'https://x.com/KidroveUAE'                                },
  { label: '📷', title: 'Instagram', href: 'https://www.instagram.com/kidroveuae/'                   },
  { label: '▶',  title: 'YouTube',   href: 'https://www.youtube.com/channel/UCtADUAmbQzj-wYNzf9S_UxQ' },
  { label: 'in', title: 'LinkedIn',  href: 'https://www.linkedin.com/company/kidrove/'               },
];

export default function Footer() {
  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer style={{ background: '#F9FAFB', borderTop: '1px solid #E5E7EB' }}>
      {/* ── Newsletter / CTA strip (Kidrove style) ── */}
      <div style={{ background: '#7C3AED' }} className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-extrabold text-white mb-2">
                Newsletter
              </h3>
              <p className="text-purple-200 text-sm leading-relaxed">
                Subscribe for updates on new activities, early bird offers,
                and exclusive workshop announcements for your child.
              </p>
            </div>
            <div className="space-y-3">
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                style={{
                  border: '1.5px solid rgba(255,255,255,0.3)',
                  background: 'rgba(255,255,255,0.15)',
                  color: '#fff',
                }}
                onFocus={e => (e.currentTarget.style.borderColor = '#fff')}
                onBlur={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)')}
              />
              <input
                id="newsletter-name"
                type="text"
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                style={{
                  border: '1.5px solid rgba(255,255,255,0.3)',
                  background: 'rgba(255,255,255,0.15)',
                  color: '#fff',
                }}
              />
              <button
                id="newsletter-submit"
                className="w-full py-3 rounded-xl font-bold text-sm cursor-pointer transition-colors"
                style={{ background: '#EC4899', color: '#fff' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#DB2777')}
                onMouseLeave={e => (e.currentTarget.style.background = '#EC4899')}
              >
                Subscribe
              </button>
              <p className="text-xs text-purple-300 text-center">
                By subscribing, you agree to receive marketing emails. Unsubscribe any time.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main footer body ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div>
            <div className="mb-4">
              <KidroveLogo />
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: '#6B7280' }}>
              Discover and book the best STEM workshops, camps, and activities for
              your kids across India.
            </p>
            {/* Social icons — purple circles exactly like Kidrove */}
            <div className="flex items-center gap-2 flex-wrap">
              {socials.map((s) => (
                <a
                  key={s.title}
                  href={s.href}
                  title={s.title}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kr-social-icon text-xs"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-extrabold text-sm mb-5" style={{ color: '#111827' }}>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm hover:underline transition-colors"
                    style={{ color: '#6B7280' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#7C3AED')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#6B7280')}
                    onClick={l.href.startsWith('#') ? (e) => {
                      e.preventDefault();
                      scrollTo(l.href);
                    } : undefined}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <h4 className="font-extrabold text-sm mt-8 mb-5" style={{ color: '#111827' }}>
              Programs
            </h4>
            <ul className="space-y-3">
              {programs.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm hover:underline"
                    style={{ color: '#6B7280' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#7C3AED')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#6B7280')}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-extrabold text-sm mb-5" style={{ color: '#111827' }}>
              Categories
            </h4>
            <ul className="space-y-3">
              {categories.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm hover:underline"
                    style={{ color: '#6B7280' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#7C3AED')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#6B7280')}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Teach section */}
            <h4 className="font-extrabold text-sm mt-8 mb-5" style={{ color: '#111827' }}>
              Teach
            </h4>
            <ul className="space-y-3">
              {['Teach as Organization', 'Teach as Individual'].map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm hover:underline" style={{ color: '#6B7280' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#7C3AED')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#6B7280')}
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-extrabold text-sm mb-5" style={{ color: '#111827' }}>
              Get In Touch
            </h4>
            <ul className="space-y-4 text-sm" style={{ color: '#6B7280' }}>
              <li className="flex items-center gap-2">
                <Mail size={15} style={{ color: '#7C3AED' }} className="flex-shrink-0" />
                <a href="mailto:hello@kidrove.com" style={{ color: '#6B7280' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#7C3AED')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#6B7280')}
                >
                  hello@kidrove.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle size={15} style={{ color: '#7C3AED' }} className="flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <Globe size={15} style={{ color: '#7C3AED' }} className="flex-shrink-0" />
                <a
                  href="https://kidrove.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#6B7280' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#7C3AED')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#6B7280')}
                >
                  www.kidrove.com
                </a>
              </li>
            </ul>

            {/* CTA button */}
            <button
              id="footer-enroll-btn"
              onClick={() => scrollTo('#register')}
              className="kr-btn-primary mt-8 w-full cursor-pointer"
            >
              Enroll Now →
            </button>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div style={{ borderTop: '1px solid #E5E7EB', background: '#F3F4F6' }}
           className="py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
             style={{ color: '#9CA3AF' }}>
          <p>© {new Date().getFullYear()} Kidrove. All rights reserved.</p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Use', 'Refund Policy'].map((t) => (
              <a key={t} href="#"
                 className="hover:underline"
                 onMouseEnter={e => (e.currentTarget.style.color = '#7C3AED')}
                 onMouseLeave={e => (e.currentTarget.style.color = '#9CA3AF')}
              >
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
