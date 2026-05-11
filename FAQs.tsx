import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'general' | 'cascade' | 'currents' | 'pricing'>('general');

  const faqsByCategory = {
    general: [
      {
        question: "How long does implementation take?",
        answer: "Full implementation is guaranteed within 30 days. Most customers are up and running within the first week."
      },
      {
        question: "Which ERPs do you integrate with?",
        answer: "We integrate with QuickBooks, NetSuite, Xero, Sage Intacct, Workday, Oracle, and most major ERP systems."
      },
      {
        question: "Do you offer training and support?",
        answer: "Yes, we provide comprehensive onboarding training and ongoing support to ensure your team gets the most out of Kusava."
      },
      {
        question: "Is my data secure?",
        answer: "Absolutely. We use bank-level encryption and comply with SOC 2 Type II standards to protect your financial data."
      }
    ],
    cascade: [
      {
        question: "How does AI invoice capture work?",
        answer: "Our AI automatically extracts invoice data from emails, PDFs, and images with 99.9% accuracy, eliminating manual data entry."
      },
      {
        question: "Can I customize approval workflows?",
        answer: "Yes, Cascade offers fully customizable approval workflows that adapt to your organization's policies and hierarchy."
      },
      {
        question: "What payment methods are supported?",
        answer: "Cascade supports ACH, wire transfers, credit cards, and checks. Domestic ACH payments have zero fees."
      }
    ],
    currents: [
      {
        question: "How often is data updated?",
        answer: "Currents provides real-time data synchronization, meaning your dashboards are always up-to-date."
      },
      {
        question: "Can I create custom reports?",
        answer: "Yes, Currents includes a powerful report builder that lets you create custom views tailored to your business needs."
      },
      {
        question: "Does it work on mobile devices?",
        answer: "Absolutely. Currents dashboards are fully responsive and optimized for mobile, tablet, and desktop viewing."
      }
    ],
    pricing: [
      {
        question: "How is Kusava priced?",
        answer: "Pricing is based on your transaction volume and feature requirements. Contact us for a custom quote."
      },
      {
        question: "Are there any setup fees?",
        answer: "No setup fees. Implementation and onboarding are included in your subscription."
      },
      {
        question: "Can I cancel anytime?",
        answer: "Yes, you can cancel anytime with 30 days notice. No long-term contracts required."
      }
    ]
  };

  const tabs = [
    { id: 'general', label: 'General' },
    { id: 'cascade', label: 'Cascade' },
    { id: 'currents', label: 'Currents' },
    { id: 'pricing', label: 'Pricing' }
  ] as const;

  return (
    <div className="min-h-screen pt-24">
      <section className="py-24 bg-[var(--kusava-navy)]">
        <div className="max-w-4xl mx-auto px-6">
          <motion.h1
            className="font-['Poppins'] text-5xl md:text-6xl font-bold text-white text-center mb-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Frequently Asked Questions
          </motion.h1>

          <motion.p
            className="text-xl text-[var(--kusava-slate)] text-center mb-12"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Find answers to common questions about Kusava
          </motion.p>

          <div className="flex flex-wrap gap-4 mb-12 justify-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setOpenIndex(null);
                }}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-[var(--kusava-cyan)] text-black'
                    : 'bg-[var(--kusava-near-black)] text-[var(--kusava-slate)] hover:text-white border border-[var(--kusava-slate)]/20'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="h-0.5 bg-[var(--kusava-gold)] mt-1"/>
                )}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {faqsByCategory[activeTab].map((faq, i) => (
              <motion.div
                key={i}
                className="border border-[var(--kusava-cyan)]/20 rounded-lg overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <button
                  className="w-full p-6 flex justify-between items-center text-left hover:bg-[var(--kusava-cyan)]/5 transition-colors"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                >
                  <span className="text-white font-semibold pr-4">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-5 h-5 text-[var(--kusava-gold)] flex-shrink-0" />
                  </motion.div>
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: openIndex === i ? 'auto' : 0,
                    opacity: openIndex === i ? 1 : 0
                  }}
                  transition={{ duration: 0.35 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 pt-0 text-[var(--kusava-slate)]">
                    {faq.answer}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-[var(--kusava-slate)] mb-4">
              Still have questions?
            </p>
            <button className="px-8 py-3 bg-[var(--kusava-cyan)] text-black rounded-lg hover:scale-105 hover:brightness-110 transition-all font-semibold">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
