import { BrowserRouter, Routes, Route } from 'react-router';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Cascade } from './pages/Cascade';
import { Currents } from './pages/Currents';
import { WhyKusava } from './pages/WhyKusava';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Resources } from './pages/Resources';
import { Partners } from './pages/Partners';
import { FAQs } from './pages/FAQs';
import { Terms, Privacy, Legal } from './pages/Legal';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[var(--kusava-navy)]">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cascade" element={<Cascade />} />
          <Route path="/currents" element={<Currents />} />
          <Route path="/why-kusava" element={<WhyKusava />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/article" element={<Resources />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/legal" element={<Legal />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}