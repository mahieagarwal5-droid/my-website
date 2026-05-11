import { motion } from 'motion/react';

export function Terms() {
  return (
    <LegalPage title="Terms and Conditions">
      <p>Last updated: May 8, 2026</p>

      <h2>1. Acceptance of Terms</h2>
      <p>By accessing and using Kusava's services, you accept and agree to be bound by the terms and provision of this agreement.</p>

      <h2>2. Use License</h2>
      <p>Permission is granted to temporarily access Kusava's services for personal or commercial use. This is the grant of a license, not a transfer of title.</p>

      <h2>3. Service Description</h2>
      <p>Kusava provides finance automation and analytics software designed to streamline accounts payable workflows and deliver real-time financial insights.</p>

      <h2>4. User Responsibilities</h2>
      <p>You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.</p>

      <h2>5. Data Security</h2>
      <p>We implement industry-standard security measures to protect your data. However, no method of transmission over the Internet is 100% secure.</p>
    </LegalPage>
  );
}

export function Privacy() {
  return (
    <LegalPage title="Privacy Policy">
      <p>Last updated: May 8, 2026</p>

      <h2>1. Information We Collect</h2>
      <p>We collect information you provide directly to us, such as when you create an account, use our services, or communicate with us.</p>

      <h2>2. How We Use Your Information</h2>
      <p>We use the information we collect to provide, maintain, and improve our services, process transactions, and communicate with you.</p>

      <h2>3. Information Sharing</h2>
      <p>We do not sell your personal information. We may share information with service providers who assist in our operations.</p>

      <h2>4. Data Retention</h2>
      <p>We retain your information for as long as your account is active or as needed to provide you services and comply with legal obligations.</p>

      <h2>5. Your Rights</h2>
      <p>You have the right to access, correct, or delete your personal information. Contact us to exercise these rights.</p>
    </LegalPage>
  );
}

export function Legal() {
  return (
    <LegalPage title="Legal Notice">
      <p>Last updated: May 8, 2026</p>

      <h2>1. Company Information</h2>
      <p>Kusava, LLC<br />Wellesley Hills, MA 02481<br />United States</p>

      <h2>2. Intellectual Property</h2>
      <p>All content, trademarks, and data on this platform are the property of Kusava or its content suppliers.</p>

      <h2>3. Limitation of Liability</h2>
      <p>Kusava shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the service.</p>

      <h2>4. Governing Law</h2>
      <p>These terms shall be governed by and construed in accordance with the laws of the Commonwealth of Massachusetts.</p>

      <h2>5. Contact Information</h2>
      <p>For legal inquiries, please contact us at legal@kusava.com</p>
    </LegalPage>
  );
}

function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen pt-24">
      <section className="py-24 bg-[var(--kusava-navy)]">
        <div className="max-w-4xl mx-auto px-6">
          <motion.h1
            className="font-['Poppins'] text-5xl md:text-6xl font-bold text-white mb-12"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {title}
          </motion.h1>

          <div className="prose prose-invert prose-lg max-w-none">
            <style>{`
              .prose h2 {
                font-family: 'Poppins', sans-serif;
                font-size: 1.875rem;
                font-weight: 600;
                color: var(--kusava-cyan);
                margin-top: 2rem;
                margin-bottom: 1rem;
              }
              .prose p {
                color: var(--kusava-slate);
                margin-bottom: 1.5rem;
                line-height: 1.75;
              }
            `}</style>
            {children}
          </div>
        </div>
      </section>
    </div>
  );
}
