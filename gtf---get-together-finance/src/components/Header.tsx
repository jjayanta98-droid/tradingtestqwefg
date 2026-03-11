import React from 'react';
import { TrendingUp, Menu, X, Phone } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#001B44] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500 p-1.5 rounded-lg">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter">GTF<span className="text-emerald-500">.</span></span>
          </div>

          <nav className="hidden md:flex items-center gap-10">
            <a href="#courses" className="text-sm font-bold hover:text-emerald-400 transition-colors">Courses</a>
            <a href="#mentorship" className="text-sm font-bold hover:text-emerald-400 transition-colors">Mentorship</a>
            <a href="#about" className="text-sm font-bold hover:text-emerald-400 transition-colors">About</a>
            <a href="#contact" className="text-sm font-bold hover:text-emerald-400 transition-colors">Contact</a>
          </nav>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-zinc-200 py-4 px-4 space-y-4">
          <a href="#about" className="block text-base font-medium text-zinc-600" onClick={() => setIsMenuOpen(false)}>About Us</a>
          <a href="#courses" className="block text-base font-medium text-zinc-600" onClick={() => setIsMenuOpen(false)}>Courses</a>
          <a href="#teachers" className="block text-base font-medium text-zinc-600" onClick={() => setIsMenuOpen(false)}>Teachers</a>
          <a href="#reviews" className="block text-base font-medium text-zinc-600" onClick={() => setIsMenuOpen(false)}>Reviews</a>
          <button className="w-full bg-emerald-600 text-white px-5 py-3 rounded-xl text-base font-semibold">Contact Us</button>
        </div>
      )}
    </header>
  );
}
