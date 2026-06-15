import { Search, Heart, User } from 'lucide-react';

function KidroveLogo({ white = false }: { white?: boolean }) {
  if (white) {
    return (
      <span className="text-2xl font-extrabold tracking-tight text-white">
        Kidrove
      </span>
    );
  }
  return (
    <span className="text-2xl font-extrabold tracking-tight">
      <span className="logo-k">K</span>
      <span className="logo-i">i</span>
      <span className="logo-d">d</span>
      <span className="logo-r">r</span>
      <span className="logo-o">o</span>
      <span className="logo-v">v</span>
      <span className="logo-e">e</span>
    </span>
  );
}

export { KidroveLogo };

export default function Navbar() {
  const scrollToForm = () =>
    document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <header className="sticky top-0 z-50">
      {/* ── Announcement bar ── */}
      <div className="announcement-bar px-4 py-2.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-white min-w-0">
          <span className="text-xl flex-shrink-0">🎉</span>
          <div className="min-w-0">
            <span className="font-bold text-sm sm:text-base block sm:inline">
              KIDROVE SUMMER 2026 — Now Open!&nbsp;
            </span>
            <span className="text-amber-100 text-xs sm:text-sm hidden sm:inline">
              Register now for AI &amp; Robotics. Limited slots available.
            </span>
          </div>
        </div>
        <button
          id="announcement-cta"
          onClick={scrollToForm}
          className="flex-shrink-0 bg-white text-amber-700 font-bold text-xs sm:text-sm px-4 py-2 rounded-full hover:bg-amber-50 transition-colors whitespace-nowrap cursor-pointer"
        >
          Register Now &rsaquo;
        </button>
      </div>

      {/* ── Main navbar ── */}
      <nav className="kr-navbar px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex-shrink-0">
            <KidroveLogo white />
          </a>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-8 text-white text-sm font-semibold">
            <a href="#details"  className="hover:text-amber-300 transition-colors">Workshop Details</a>
            <a href="#outcomes" className="hover:text-amber-300 transition-colors">What You'll Learn</a>
            <a href="#faq"      className="hover:text-amber-300 transition-colors">FAQ</a>
            <a href="#register" className="hover:text-amber-300 transition-colors">Contact</a>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <button
              id="nav-search"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <Search size={17} />
            </button>
            <button
              id="nav-wishlist"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <Heart size={17} />
            </button>
            <button
              id="nav-enroll-btn"
              onClick={scrollToForm}
              className="flex items-center gap-1.5 bg-white text-purple-700 font-bold text-sm px-5 py-2 rounded-full hover:bg-purple-50 transition-colors cursor-pointer"
            >
              <User size={15} />
              Enroll Now
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
