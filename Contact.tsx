import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Phone, Loader2, CheckCircle2 } from 'lucide-react';

export function Contact() {
  const [formState, setFormState] = useState<'idle' | 'loading' | 'success'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('loading');

    setTimeout(() => {
      setFormState('success');
      setTimeout(() => {
        setFormState('idle');
        setFormData({ name: '', email: '', company: '', message: '' });
      }, 3000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen pt-24">
      <section className="py-24 bg-[var(--kusava-navy)]">
        <div className="max-w-[1440px] mx-auto px-6">
          <motion.h1
            className="font-['Poppins'] text-5xl md:text-6xl font-bold text-white text-center mb-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Ready to Get Started?
          </motion.h1>

          <motion.p
            className="text-xl text-[var(--kusava-slate)] text-center max-w-2xl mx-auto mb-16"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Get in touch with us to learn how Kusava can transform your finance operations
          </motion.p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-white mb-2 font-semibold">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[var(--kusava-near-black)] border-2 border-[var(--kusava-slate)]/20 rounded-lg text-white focus:border-[var(--kusava-cyan)] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-white mb-2 font-semibold">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[var(--kusava-near-black)] border-2 border-[var(--kusava-slate)]/20 rounded-lg text-white focus:border-[var(--kusava-cyan)] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-white mb-2 font-semibold">Company</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[var(--kusava-near-black)] border-2 border-[var(--kusava-slate)]/20 rounded-lg text-white focus:border-[var(--kusava-cyan)] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-white mb-2 font-semibold">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-[var(--kusava-near-black)] border-2 border-[var(--kusava-slate)]/20 rounded-lg text-white focus:border-[var(--kusava-cyan)] focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formState !== 'idle'}
                  className="w-full px-8 py-4 bg-[var(--kusava-cyan)] text-black rounded-lg hover:scale-105 hover:brightness-110 transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {formState === 'loading' && <Loader2 className="w-5 h-5 animate-spin" />}
                  {formState === 'success' && <CheckCircle2 className="w-5 h-5" />}
                  {formState === 'idle' && 'Send Message'}
                  {formState === 'loading' && 'Sending...'}
                  {formState === 'success' && 'Message Sent!'}
                </button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[var(--kusava-cyan)]/10 rounded-lg">
                    <MapPin className="w-6 h-6 text-[var(--kusava-cyan)]" />
                  </div>
                  <div>
                    <h3 className="font-['Poppins'] text-xl font-semibold text-white mb-2">Address</h3>
                    <p className="text-[var(--kusava-slate)]">Wellesley Hills, MA 02481, United States</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[var(--kusava-gold)]/10 rounded-lg">
                    <Mail className="w-6 h-6 text-[var(--kusava-gold)]" />
                  </div>
                  <div>
                    <h3 className="font-['Poppins'] text-xl font-semibold text-white mb-2">Email</h3>
                    <p className="text-[var(--kusava-slate)]">contact@kusava.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[var(--kusava-cyan)]/10 rounded-lg">
                    <Phone className="w-6 h-6 text-[var(--kusava-cyan)]" />
                  </div>
                  <div>
                    <h3 className="font-['Poppins'] text-xl font-semibold text-white mb-2">Phone</h3>
                    <p className="text-[var(--kusava-slate)]">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="mt-12 aspect-video bg-[var(--kusava-near-black)] rounded-lg border border-[var(--kusava-cyan)]/20 flex items-center justify-center">
                  <span className="text-[var(--kusava-slate)]">Google Maps</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
