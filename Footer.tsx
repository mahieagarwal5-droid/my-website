import { Link } from 'react-router';
import { Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[var(--kusava-near-black)] border-t border-[var(--kusava-cyan)]/20 py-12">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--kusava-cyan)] to-[var(--kusava-navy)] flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-white rounded-full" style={{
                  clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 100%)'
                }}/>
              </div>
              <span className="font-['Poppins'] font-bold text-white tracking-wide">KUSAVA</span>
            </div>
            <p className="text-[var(--kusava-slate)] mb-4">
              Smart Finance Solutions Built for Bold, Modern Pioneers
            </p>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--kusava-slate)] hover:text-[var(--kusava-cyan)] transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--kusava-slate)] hover:text-[var(--kusava-cyan)] transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-['Poppins'] font-semibold text-white mb-4">Solutions</h4>
            <ul className="space-y-2">
              <li><Link to="/cascade" className="text-[var(--kusava-slate)] hover:text-[var(--kusava-cyan)] transition-colors">Cascade</Link></li>
              <li><Link to="/currents" className="text-[var(--kusava-slate)] hover:text-[var(--kusava-cyan)] transition-colors">Currents</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-['Poppins'] font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2">
              <li><Link to="/why-kusava" className="text-[var(--kusava-slate)] hover:text-[var(--kusava-cyan)] transition-colors">Why Kusava</Link></li>
              <li><Link to="/about" className="text-[var(--kusava-slate)] hover:text-[var(--kusava-cyan)] transition-colors">About Us</Link></li>
              <li><Link to="/partners" className="text-[var(--kusava-slate)] hover:text-[var(--kusava-cyan)] transition-colors">Partners</Link></li>
              <li><Link to="/contact" className="text-[var(--kusava-slate)] hover:text-[var(--kusava-cyan)] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-['Poppins'] font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><Link to="/resources" className="text-[var(--kusava-slate)] hover:text-[var(--kusava-cyan)] transition-colors">Blog</Link></li>
              <li><Link to="/faqs" className="text-[var(--kusava-slate)] hover:text-[var(--kusava-cyan)] transition-colors">FAQs</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--kusava-cyan)]/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-[var(--kusava-slate)]">
            <p>Wellesley Hills, MA 02481, United States</p>
          </div>
          <div className="flex gap-6">
            <Link to="/terms" className="text-[var(--kusava-slate)] hover:text-[var(--kusava-cyan)] transition-colors">Terms and Conditions</Link>
            <Link to="/privacy" className="text-[var(--kusava-slate)] hover:text-[var(--kusava-cyan)] transition-colors">Privacy Policy</Link>
            <Link to="/legal" className="text-[var(--kusava-slate)] hover:text-[var(--kusava-cyan)] transition-colors">Legal Notice</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
