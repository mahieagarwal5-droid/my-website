import { motion } from 'motion/react';
import { TrendingUp, PieChart, BarChart3, LineChart } from 'lucide-react';

export function Currents() {
  const benefits = [
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Make reporting crystal clear for strategic decisions",
      description: "Transform complex financial data into clear, actionable insights that drive business strategy"
    },
    {
      icon: <PieChart className="w-12 h-12" />,
      title: "Turn raw data into action-ready intelligence",
      description: "Automated data aggregation and analysis delivers insights you can act on immediately"
    },
    {
      icon: <BarChart3 className="w-12 h-12" />,
      title: "Spot trends and seize opportunities",
      description: "Real-time dashboards surface patterns and opportunities as they emerge"
    },
    {
      icon: <LineChart className="w-12 h-12" />,
      title: "Unify data into a single intuitive view",
      description: "All your financial metrics in one place, updated in real-time, always accurate"
    }
  ];

  const stats = [
    { value: "98%", label: "Data Accuracy" },
    { value: "10x", label: "Faster Reporting" },
    { value: "24/7", label: "Real-Time Sync" },
    { value: "Zero", label: "Manual Updates" }
  ];

  return (
    <div className="min-h-screen pt-24">
      <section className="py-24 bg-[var(--kusava-near-black)] relative overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <motion.path
            d="M 0 300 Q 250 250 500 300 T 1000 300 T 1500 300"
            stroke="var(--kusava-cyan)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <motion.path
            d="M 0 400 Q 250 350 500 400 T 1000 400 T 1500 400"
            stroke="var(--kusava-gold)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.3, ease: "easeInOut" }}
          />
        </svg>

        <div className="max-w-[1440px] mx-auto px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-['Poppins'] text-6xl md:text-7xl font-bold text-white mb-6">
              Currents
            </h1>
            <p className="text-2xl text-[var(--kusava-slate)] max-w-3xl mx-auto">
              Real-time financial analytics that turn data into decisions
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-5xl font-['Poppins'] font-bold text-[var(--kusava-gold)] mb-2">
                  {stat.value}
                </div>
                <div className="text-white">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="aspect-video bg-gradient-to-br from-[var(--kusava-gold)]/20 to-[var(--kusava-near-black)] rounded-lg border border-[var(--kusava-gold)]/30 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="text-[var(--kusava-slate)] text-xl">Dashboard Preview</div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-[var(--kusava-navy)]">
        <div className="max-w-[1440px] mx-auto px-6">
          <h2 className="font-['Poppins'] text-4xl md:text-5xl font-bold text-white text-center mb-16">
            Real-Time Insight. Zero Spreadsheets.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                className="p-8 bg-[var(--kusava-near-black)] rounded-lg border border-[var(--kusava-cyan)]/20 hover:border-[var(--kusava-cyan)] transition-all group"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-[var(--kusava-gold)] mb-4 group-hover:text-[var(--kusava-cyan)] transition-colors">
                  {benefit.icon}
                </div>
                <h3 className="font-['Poppins'] text-xl font-semibold text-white mb-3">
                  {benefit.title}
                </h3>
                <p className="text-[var(--kusava-slate)]">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <button className="px-12 py-4 bg-[var(--kusava-cyan)] text-black rounded-lg hover:scale-105 hover:brightness-110 transition-all font-semibold">
              Explore Currents Analytics
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
