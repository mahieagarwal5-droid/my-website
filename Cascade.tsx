import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export function Cascade() {
  const features = [
    {
      category: "Vendor Management",
      items: [
        "Auto vendor setup and registration",
        "Vendor regulatory compliance",
        "Supply chain due diligence",
        "Vendor payment terms and setup",
        "Vendor management and self-service"
      ]
    },
    {
      category: "Invoice Processing",
      items: [
        "AI invoice absorption via email",
        "Bulk invoice imports",
        "Live invoice tracking",
        "Flexible line-item management",
        "Customizable accounting codes"
      ]
    },
    {
      category: "Payment Processing",
      items: [
        "Early payment discount optimization",
        "Multiple payment method integration",
        "Intelligent payment scheduling",
        "Pay-when-paid functionality",
        "Vendor-specific deductions"
      ]
    },
    {
      category: "Approval Workflows",
      items: [
        "Dynamic approval workflow",
        "Real-time approval visibility",
        "Delegation of authority",
        "Approver trail and invoice logging",
        "PO matching"
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-24">
      <section className="py-24 bg-[var(--kusava-navy)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `linear-gradient(rgba(0,180,216,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,180,216,0.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}/>

        <div className="max-w-[1440px] mx-auto px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-['Poppins'] text-6xl md:text-7xl font-bold text-white mb-6">
              Cascade
            </h1>
            <p className="text-2xl text-[var(--kusava-slate)] max-w-3xl mx-auto">
              Automate your entire AP workflow with AI-powered invoice processing, approval routing, and payment scheduling
            </p>
          </motion.div>

          <motion.div
            className="aspect-video bg-gradient-to-br from-[var(--kusava-cyan)]/20 to-[var(--kusava-navy)] rounded-lg border border-[var(--kusava-cyan)]/30 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="text-[var(--kusava-slate)] text-xl">Product Demo</div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-[var(--kusava-near-black)]">
        <div className="max-w-[1440px] mx-auto px-6">
          <h2 className="font-['Poppins'] text-4xl md:text-5xl font-bold text-white text-center mb-16">
            Complete AP Automation
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {features.map((category, i) => (
              <motion.div
                key={i}
                className="bg-[var(--kusava-navy)] p-8 rounded-lg border border-[var(--kusava-gold)]/20"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <h3 className="font-['Poppins'] text-2xl font-semibold text-[var(--kusava-gold)] mb-6">
                  {category.category}
                </h3>

                <ul className="space-y-4">
                  {category.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[var(--kusava-cyan)] flex-shrink-0 mt-0.5"/>
                      <span className="text-white">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <button className="px-12 py-4 bg-[var(--kusava-cyan)] text-black rounded-lg hover:scale-105 hover:brightness-110 transition-all font-semibold">
              Discover Cascade Features
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
