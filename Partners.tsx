import { motion } from 'motion/react';

export function Partners() {
  const partners = [
    "QuickBooks", "NetSuite", "Xero", "Sage Intacct", "Workday", "Oracle",
    "Microsoft Dynamics", "SAP", "Freshbooks", "Wave", "Zoho Books", "AccountEdge"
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
            Our Partners
          </motion.h1>

          <motion.p
            className="text-xl text-[var(--kusava-slate)] text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Kusava integrates seamlessly with the tools you already use
          </motion.p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-24">
            {partners.map((partner, i) => (
              <motion.div
                key={i}
                className="aspect-video bg-[var(--kusava-near-black)] rounded-lg border border-[var(--kusava-cyan)]/20 flex items-center justify-center hover:border-[var(--kusava-cyan)] hover:scale-105 transition-all"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <span className="text-white font-['Poppins'] font-semibold">{partner}</span>
              </motion.div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-[var(--kusava-near-black)] to-[var(--kusava-navy)] rounded-lg p-12 text-center border border-[var(--kusava-gold)]/20">
            <h2 className="font-['Poppins'] text-4xl font-bold text-white mb-6">
              Become a Partner
            </h2>
            <p className="text-xl text-[var(--kusava-slate)] mb-8 max-w-2xl mx-auto">
              Join our growing ecosystem of technology partners and help us deliver exceptional value to finance teams everywhere
            </p>
            <button className="px-12 py-4 bg-[var(--kusava-gold)] text-black rounded-lg hover:scale-105 hover:brightness-110 transition-all font-semibold">
              Partner With Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
