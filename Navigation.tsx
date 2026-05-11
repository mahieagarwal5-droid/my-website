import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X, ChevronDown } from 'lucide-react';
import kusavaLogo from '@/assets/kusava-logo.svg';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 80;
      setIsScrolled(scrolled);

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location]);

  return (
    <>
      <div
        className="fixed top-0 left-0 w-full h-[2px] z-[60]"
        style={{
          background: `linear-gradient(to right, var(--kusava-cyan) ${scrollProgress}%, transparent ${scrollProgress}%)`
        }}
      />

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'h-[60px] bg-[rgba(13,27,62,0.95)] backdrop-blur-[12px]'
            : 'h-[80px] bg-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 h-full flex items-center justify-between">
          <Link
            to="/"
            className={`transition-transform duration-300 ${isScrolled ? 'scale-85' : 'scale-100'}`}
          >
            <img
              src={kusavaLogo}
              alt="Kusava"
              className={`transition-all duration-300 w-auto ${isScrolled ? 'h-8' : 'h-10'}`}
            />
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            <Link to="/" className="text-white hover:text-[var(--kusava-cyan)] transition-colors relative group">
              Home
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[var(--kusava-cyan)] group-hover:w-full transition-all duration-200"/>
            </Link>

            <div className="relative group">
              <button
                className="text-white hover:text-[var(--kusava-cyan)] transition-colors flex items-center gap-1"
                onMouseEnter={() => setActiveDropdown('solutions')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                Solutions
                <ChevronDown className="w-4 h-4" />
              </button>
              {activeDropdown === 'solutions' && (
                <div
                  className="absolute top-full left-0 mt-2 bg-[var(--kusava-navy)] border border-[var(--kusava-cyan)]/20 rounded-lg shadow-lg py-2 min-w-[200px]"
                  onMouseEnter={() => setActiveDropdown('solutions')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link to="/cascade" className="block px-4 py-2 text-white hover:bg-[var(--kusava-cyan)]/10 hover:text-[var(--kusava-cyan)]">
                    Cascade
                  </Link>
                  <Link to="/currents" className="block px-4 py-2 text-white hover:bg-[var(--kusava-cyan)]/10 hover:text-[var(--kusava-cyan)]">
                    Currents
                  </Link>
                </div>
              )}
            </div>

            <Link to="/why-kusava" className="text-white hover:text-[var(--kusava-cyan)] transition-colors relative group">
              Why Kusava
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[var(--kusava-cyan)] group-hover:w-full transition-all duration-200"/>
            </Link>
            <Link to="/resources" className="text-white hover:text-[var(--kusava-cyan)] transition-colors relative group">
              Resources
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[var(--kusava-cyan)] group-hover:w-full transition-all duration-200"/>
            </Link>
            <Link to="/partners" className="text-white hover:text-[var(--kusava-cyan)] transition-colors relative group">
              Partners
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[var(--kusava-cyan)] group-hover:w-full transition-all duration-200"/>
            </Link>
            <Link to="/faqs" className="text-white hover:text-[var(--kusava-cyan)] transition-colors relative group">
              FAQs
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[var(--kusava-cyan)] group-hover:w-full transition-all duration-200"/>
            </Link>
            <Link to="/about" className="text-white hover:text-[var(--kusava-cyan)] transition-colors relative group">
              About Us
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[var(--kusava-cyan)] group-hover:w-full transition-all duration-200"/>
            </Link>
            <Link to="/contact" className="text-white hover:text-[var(--kusava-cyan)] transition-colors relative group">
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[var(--kusava-cyan)] group-hover:w-full transition-all duration-200"/>
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <button className="px-6 py-2 text-white hover:text-[var(--kusava-cyan)] transition-colors">
              Log In
            </button>
            <button className="px-6 py-3 bg-[var(--kusava-cyan)] text-black rounded-lg hover:scale-105 hover:brightness-110 transition-all relative overflow-hidden group">
              <span className="relative z-10">Book a Demo</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"/>
            </button>
          </div>

          <button
            className="lg:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-[var(--kusava-navy)] border-t border-[var(--kusava-cyan)]/20">
            <div className="flex flex-col p-6 gap-4">
              <Link to="/" className="text-white hover:text-[var(--kusava-cyan)] transition-colors">Home</Link>
              <Link to="/cascade" className="text-white hover:text-[var(--kusava-cyan)] transition-colors">Cascade</Link>
              <Link to="/currents" className="text-white hover:text-[var(--kusava-cyan)] transition-colors">Currents</Link>
              <Link to="/why-kusava" className="text-white hover:text-[var(--kusava-cyan)] transition-colors">Why Kusava</Link>
              <Link to="/resources" className="text-white hover:text-[var(--kusava-cyan)] transition-colors">Resources</Link>
              <Link to="/partners" className="text-white hover:text-[var(--kusava-cyan)] transition-colors">Partners</Link>
              <Link to="/faqs" className="text-white hover:text-[var(--kusava-cyan)] transition-colors">FAQs</Link>
              <Link to="/about" className="text-white hover:text-[var(--kusava-cyan)] transition-colors">About Us</Link>
              <Link to="/contact" className="text-white hover:text-[var(--kusava-cyan)] transition-colors">Contact</Link>
              <div className="border-t border-[var(--kusava-cyan)]/20 pt-4 mt-2 flex flex-col gap-3">
                <button className="px-6 py-2 text-white hover:text-[var(--kusava-cyan)] transition-colors text-left">Log In</button>
                <button className="px-6 py-3 bg-[var(--kusava-cyan)] text-black rounded-lg">Book a Demo</button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
