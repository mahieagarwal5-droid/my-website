import { motion } from 'motion/react';
import { Target, Users, Award, Globe } from 'lucide-react';

export function About() {
  const values = [
    { icon: <Target className="w-8 h-8" />, title: "Innovation", description: "Pushing boundaries in fintech automation" },
    { icon: <Users className="w-8 h-8" />, title: "Customer First", description: "Your success is our mission" },
    { icon: <Award className="w-8 h-8" />, title: "Excellence", description: "Setting the standard for quality" },
    { icon: <Globe className="w-8 h-8" />, title: "Integrity", description: "Trust through transparency" }
  ];

  return (
    <div className="min-h-screen pt-24">
      <section className="py-24 bg-[var(--kusava-navy)]">
        <div className="max-w-[1440px] mx-auto px-6">
          <motion.h1
            className="font-['Poppins'] text-5xl md:text-6xl font-bold text-white text-center mb-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            About Kusava
          </motion.h1>

          <motion.p
            className="text-2xl text-[var(--kusava-slate)] text-center max-w-4xl mx-auto mb-24"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            We're building the future of finance automation — intelligent, integrated, and designed for modern businesses who refuse to settle for slow, manual processes.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
            {values.map((value, i) => (
              <motion.div
                key={i}
                className="p-6 bg-[var(--kusava-near-black)] rounded-lg text-center border border-[var(--kusava-gold)]/20"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-[var(--kusava-gold)] flex justify-center mb-4">{value.icon}</div>
                <h3 className="font-['Poppins'] text-xl font-semibold text-white mb-2">{value.title}</h3>
                <p className="text-[var(--kusava-slate)]">{value.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="mb-24">
            <h2 className="font-['Poppins'] text-4xl font-bold text-white text-center mb-12">Our Mission</h2>
            <div className="max-w-4xl mx-auto">
              <motion.p
                className="text-xl text-white mb-6 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                Every finance team deserves tools that work as hard as they do.
              </motion.p>
              <motion.p
                className="text-xl text-[var(--kusava-slate)] leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                At Kusava, we believe financial operations should be automated, insightful, and effortless. We're on a mission to eliminate the busywork that holds finance teams back, replacing manual processes with intelligent automation that delivers real-time insights and drives better business decisions.
              </motion.p>
            </div>
          </div>

          <div className="text-center">
            <h2 className="font-['Poppins'] text-4xl font-bold text-white mb-8">Our Location</h2>
            <p className="text-xl text-[var(--kusava-slate)] mb-8">
              Wellesley Hills, MA 02481, United States
            </p>
            <div className="aspect-video max-w-4xl mx-auto bg-[var(--kusava-near-black)] rounded-lg border border-[var(--kusava-cyan)]/20 flex items-center justify-center">
              <span className="text-[var(--kusava-slate)]">Map Location</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
