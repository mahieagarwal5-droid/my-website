import { motion } from 'motion/react';
import { Building2, Users, TrendingUp } from 'lucide-react';

export function WhyKusava() {
  const audiences = [
    {
      icon: <Building2 className="w-12 h-12" />,
      title: "Owners",
      description: "Get complete visibility into your financial operations with real-time dashboards and automated workflows that free up your team to focus on growth."
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Businesses with Employees",
      description: "Empower your finance team with tools that eliminate manual data entry, reduce errors, and provide instant access to the insights they need."
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Businesses with Vendors",
      description: "Streamline vendor relationships with automated invoice processing, self-service portals, and intelligent payment scheduling."
    }
  ];

  const values = [
    { title: "Plan", description: "Strategic financial planning powered by real-time data and predictive analytics" },
    { title: "Execute", description: "Automated workflows that turn strategy into action without manual intervention" },
    { title: "Report", description: "Instant visibility into financial performance across all dimensions of your business" }
  ];

  return (
    <div className="min-h-screen pt-24">
      <section className="py-24 bg-[var(--kusava-navy)]">
        <div className="max-w-[1440px] mx-auto px-6">
          <motion.h1
            className="font-['Poppins'] text-5xl md:text-6xl font-bold text-white text-center mb-16"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Why Kusava?
          </motion.h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
            <div>
              <h2 className="font-['Poppins'] text-3xl font-semibold text-white mb-6">Before Kusava</h2>
              <div className="aspect-video bg-[var(--kusava-slate)]/20 rounded-lg flex items-center justify-center grayscale">
                <span className="text-[var(--kusava-slate)]">Chaotic Workspace</span>
              </div>
              <ul className="mt-6 space-y-3 text-[var(--kusava-slate)]">
                <li>• Manual data entry consuming valuable time</li>
                <li>• Disconnected systems and tools</li>
                <li>• Delayed financial insights</li>
                <li>• Error-prone processes</li>
              </ul>
            </div>

            <div>
              <h2 className="font-['Poppins'] text-3xl font-semibold text-white mb-6">With Kusava</h2>
              <div className="aspect-video bg-gradient-to-br from-[var(--kusava-cyan)]/20 to-[var(--kusava-navy)] rounded-lg border border-[var(--kusava-cyan)]/30 flex items-center justify-center">
                <span className="text-white">Efficient Workspace</span>
              </div>
              <ul className="mt-6 space-y-3 text-white">
                <li>• Automated workflows saving hours daily</li>
                <li>• Unified platform for all finance operations</li>
                <li>• Real-time financial intelligence</li>
                <li>• 99.9% accuracy guaranteed</li>
              </ul>
            </div>
          </div>

          <h2 className="font-['Poppins'] text-4xl font-bold text-white text-center mb-12">
            Built for Every Business
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {audiences.map((audience, i) => (
              <motion.div
                key={i}
                className="p-8 bg-[var(--kusava-near-black)] rounded-lg border-l-4 border-[var(--kusava-gold)] hover:border-[var(--kusava-cyan)] transition-all"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-[var(--kusava-gold)] mb-4">{audience.icon}</div>
                <h3 className="font-['Poppins'] text-2xl font-semibold text-white mb-4">{audience.title}</h3>
                <p className="text-[var(--kusava-slate)]">{audience.description}</p>
              </motion.div>
            ))}
          </div>

          <h2 className="font-['Poppins'] text-4xl font-bold text-white text-center mb-12">
            Our Approach
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={i}
                className="p-8 bg-[var(--kusava-near-black)] rounded-lg text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-16 h-16 rounded-full bg-[var(--kusava-gold)]/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-['Poppins'] font-bold text-[var(--kusava-gold)]">{i + 1}</span>
                </div>
                <h3 className="font-['Poppins'] text-2xl font-semibold text-white mb-4">{value.title}</h3>
                <p className="text-[var(--kusava-slate)]">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
