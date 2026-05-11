import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ChevronDown, Check, X } from 'lucide-react';
import { motion } from 'motion/react';

export function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ImpactStatsStrip />
      <PainPointsSection />
      <CascadeSpotlight />
      <CurrentsSpotlight />
      <HowItWorksSection />
      <SocialProofTicker />
      <CompetitorComparison />
      <CaseStudyCards />
      <FAQPreview />
      <FinalCTA />
    </div>
  );
}

function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [particles, setParticles] = useState<Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    originalX: number;
    originalY: number;
  }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particleCount = window.innerWidth > 768 ? 120 : 40;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    const initialParticles = Array.from({ length: particleCount }, (_, i) => {
      const angle = (i / particleCount) * Math.PI * 2;
      const radius = Math.random() * 200 + 100;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;

      return {
        x: centerX,
        y: centerY,
        vx: (x - centerX) * 0.02,
        vy: (y - centerY) * 0.02,
        originalX: x,
        originalY: y
      };
    });

    setParticles(initialParticles);

    let animationFrame: number;
    let frame = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      initialParticles.forEach((particle, i) => {
        if (frame < 100) {
          particle.x += particle.vx;
          particle.y += particle.vy;
        } else {
          const dx = particle.originalX - particle.x;
          const dy = particle.originalY - particle.y;
          particle.x += dx * 0.05;
          particle.y += dy * 0.05;
        }

        const isCyan = i % 3 === 0;
        ctx.fillStyle = isCyan ? 'rgba(0, 180, 216, 0.6)' : 'rgba(255, 255, 255, 0.4)';
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, 2, 0, Math.PI * 2);
        ctx.fill();

        initialParticles.forEach((otherParticle, j) => {
          if (i !== j) {
            const dx = particle.x - otherParticle.x;
            const dy = particle.y - otherParticle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
              ctx.strokeStyle = `rgba(0, 180, 216, ${0.2 * (1 - distance / 100)})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(particle.x, particle.y);
              ctx.lineTo(otherParticle.x, otherParticle.y);
              ctx.stroke();
            }
          }
        });
      });

      frame++;
      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[var(--kusava-navy)] overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.h1
          className="font-['Poppins'] text-5xl md:text-7xl font-bold text-white mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Stop Drowning in Invoices. Start Running Finance.
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-[var(--kusava-slate)] mb-8 font-light"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Kusava automates your entire AP workflow and delivers real-time financial insight — so your team stops firefighting and starts making decisions.
        </motion.p>

        <motion.button
          className="px-8 py-4 bg-[var(--kusava-cyan)] text-black rounded-lg hover:scale-105 hover:brightness-110 transition-all relative overflow-hidden group font-semibold"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <span className="relative z-10">Book a Demo</span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[3s] group-hover:duration-1000"/>
        </motion.button>

        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8 text-[var(--kusava-cyan)]" />
        </motion.div>
      </div>
    </section>
  );
}

function ImpactStatsStrip() {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({ stat1: 0, stat2: 0, stat3: 0, stat4: 0 });
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 1400;
    const steps = 60;
    const increment = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setCounts({
        stat1: Math.floor(80 * progress),
        stat2: Math.floor(30 * progress),
        stat3: Math.floor(100 * progress),
        stat4: 0
      });

      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, increment);

    return () => clearInterval(timer);
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      className="py-16 bg-[var(--kusava-navy)] border-y border-[var(--kusava-gold)]"
    >
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-['Poppins'] font-bold text-[var(--kusava-gold)] mb-2">
              {counts.stat1}%
            </div>
            <div className="text-white">Reduction in manual AP processing time</div>
          </div>
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-['Poppins'] font-bold text-[var(--kusava-gold)] mb-2">
              {counts.stat2} Days
            </div>
            <div className="text-white">Full implementation, guaranteed</div>
          </div>
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-['Poppins'] font-bold text-[var(--kusava-gold)] mb-2">
              {counts.stat3}%
            </div>
            <div className="text-white">Of invoices reviewed automatically</div>
          </div>
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-['Poppins'] font-bold text-[var(--kusava-gold)] mb-2">
              Zero
            </div>
            <div className="text-white">Manual journal entries with ERP sync</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PainPointsSection() {
  const painPoints = [
    "Your finance team spends more time on data entry than strategy",
    "You don't know your cash position until the month is already over",
    "Vendor invoices sit in email chains waiting for someone to approve",
    "You're paying for 4 different finance tools that don't talk to each other"
  ];

  return (
    <section className="py-24 bg-[var(--kusava-near-black)]">
      <div className="max-w-[1440px] mx-auto px-6">
        <h2 className="font-['Poppins'] text-4xl md:text-5xl font-bold text-white text-center mb-16">
          Does This Sound Familiar?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {painPoints.map((point, i) => (
            <motion.div
              key={i}
              className="relative p-8 bg-[var(--kusava-navy)] rounded-lg border border-transparent hover:border-[var(--kusava-cyan)] transition-all duration-500 group overflow-hidden"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <p className="text-white text-lg mb-4">{point}</p>
              <motion.div
                className="text-[var(--kusava-gold)] font-semibold opacity-0 group-hover:opacity-100 transition-opacity"
                initial={{ y: 20 }}
                whileHover={{ y: 0 }}
              >
                Kusava solves this →
              </motion.div>
              <div className="absolute inset-0 border-2 border-[var(--kusava-cyan)] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{
                strokeDasharray: '1000',
                strokeDashoffset: '1000',
                animation: 'drawBorder 0.5s forwards'
              }}/>
            </motion.div>
          ))}
        </div>

        <p className="text-center font-['Poppins'] text-2xl md:text-3xl font-semibold text-white">
          Kusava fixes all of this. In one platform.
        </p>
      </div>
    </section>
  );
}

function CascadeSpotlight() {
  const features = [
    "AI invoice absorption via email",
    "Auto vendor setup and registration",
    "Approval routing with PO matching",
    "Bulk invoice imports",
    "Early payment discount optimization",
    "Live invoice tracking",
    "Intelligent payment scheduling",
    "Vendor self-service dashboard",
    "Multiple payment method integration"
  ];

  return (
    <section className="py-24 bg-[var(--kusava-navy)]">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-['Poppins'] text-4xl md:text-5xl font-bold text-white mb-8">
              Your AP Team Just Got a Superpower
            </h2>

            <ul className="space-y-4 mb-8">
              {features.map((feature, i) => (
                <motion.li
                  key={i}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="w-2 h-2 rounded-full bg-[var(--kusava-gold)] mt-2 flex-shrink-0"/>
                  <span className="text-[var(--kusava-slate)] text-lg">{feature}</span>
                </motion.li>
              ))}
            </ul>

            <Link
              to="/cascade"
              className="text-[var(--kusava-gold)] hover:text-[var(--kusava-cyan)] font-semibold group inline-flex items-center gap-2"
            >
              Discover Cascade Features
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="aspect-video bg-gradient-to-br from-[var(--kusava-cyan)]/20 to-[var(--kusava-navy)] rounded-lg border border-[var(--kusava-cyan)]/30 flex items-center justify-center">
              <div className="text-[var(--kusava-slate)]">Product UI Mockup</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CurrentsSpotlight() {
  const benefits = [
    "Make reporting crystal clear for strategic decisions",
    "Turn raw data into action-ready intelligence",
    "Spot trends and seize opportunities",
    "Unify data into a single intuitive view"
  ];

  return (
    <section className="py-24 bg-[var(--kusava-near-black)]">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="aspect-video bg-gradient-to-br from-[var(--kusava-gold)]/20 to-[var(--kusava-near-black)] rounded-lg border border-[var(--kusava-gold)]/30 flex items-center justify-center">
              <div className="text-[var(--kusava-slate)]">Analytics Dashboard Mockup</div>
            </div>
          </motion.div>

          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-['Poppins'] text-4xl md:text-5xl font-bold text-white mb-8">
              Real-Time Insight. Zero Spreadsheets.
            </h2>

            <ul className="space-y-4 mb-8">
              {benefits.map((benefit, i) => (
                <motion.li
                  key={i}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Check className="w-6 h-6 text-[var(--kusava-cyan)] flex-shrink-0"/>
                  <span className="text-[var(--kusava-slate)] text-lg">{benefit}</span>
                </motion.li>
              ))}
            </ul>

            <Link
              to="/currents"
              className="text-[var(--kusava-cyan)] hover:text-[var(--kusava-gold)] font-semibold group inline-flex items-center gap-2"
            >
              Explore Currents Analytics
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Connect",
      description: "Link your ERP in 5 minutes. QuickBooks, NetSuite, Xero, Sage, Workday, Oracle."
    },
    {
      number: "02",
      title: "Onboard",
      description: "Upload your spend policy, configure approval workflows, issue first card in 1 minute."
    },
    {
      number: "03",
      title: "Automate",
      description: "AI captures invoices, codes transactions, enforces policy, routes approvals."
    },
    {
      number: "04",
      title: "Pay",
      description: "Validated spend paid via ACH, card, check, or wire. Zero fees on domestic ACH."
    },
    {
      number: "05",
      title: "Analyse",
      description: "Real-time dashboards sync automatically. Month-end close becomes a formality."
    }
  ];

  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('how-it-works');
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const sectionHeight = rect.height;
      const scrollPosition = -rect.top;

      if (scrollPosition > 0 && scrollPosition < sectionHeight) {
        const stepIndex = Math.floor((scrollPosition / sectionHeight) * steps.length);
        setActiveStep(Math.min(stepIndex, steps.length - 1));
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="how-it-works" className="py-24 bg-[var(--kusava-navy)]">
      <div className="max-w-[1440px] mx-auto px-6">
        <h2 className="font-['Poppins'] text-4xl md:text-5xl font-bold text-white text-center mb-16">
          How Kusava Works
        </h2>

        <div className="hidden md:flex justify-between items-start relative">
          <div className="absolute top-12 left-0 right-0 h-[2px] bg-[var(--kusava-slate)]/30">
            <motion.div
              className="h-full bg-[var(--kusava-cyan)]"
              style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          {steps.map((step, i) => (
            <div key={i} className="flex-1 flex flex-col items-center relative">
              <motion.div
                className={`w-24 h-24 rounded-full border-4 flex items-center justify-center mb-6 transition-all ${
                  i <= activeStep
                    ? 'border-[var(--kusava-cyan)] bg-[var(--kusava-cyan)]/10'
                    : 'border-[var(--kusava-slate)]/30 bg-transparent'
                }`}
                animate={i === activeStep ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 0.5 }}
              >
                <span className={`font-['Poppins'] text-3xl font-bold ${
                  i <= activeStep ? 'text-[var(--kusava-gold)]' : 'text-[var(--kusava-slate)]'
                }`}>
                  {step.number}
                </span>
              </motion.div>

              <h3 className="font-['Poppins'] text-xl font-semibold text-white mb-2">
                {step.title}
              </h3>
              <p className="text-[var(--kusava-slate)] text-center text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="md:hidden space-y-6">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="p-6 bg-[var(--kusava-near-black)] rounded-lg border border-[var(--kusava-cyan)]/20"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="text-4xl font-['Poppins'] font-bold text-[var(--kusava-gold)] mb-2">
                {step.number}
              </div>
              <h3 className="font-['Poppins'] text-xl font-semibold text-white mb-2">
                {step.title}
              </h3>
              <p className="text-[var(--kusava-slate)]">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SocialProofTicker() {
  const quotes = [
    "Invoice processing time dropped by 50% in the first month — CFO, Retail Group",
    "We replaced 3 separate finance tools with Kusava — Controller, Tech Company",
    "Real-time dashboards changed how our leadership team makes decisions — CEO, Logistics Firm",
    "Best AP automation decision we've made — Finance Director, Manufacturing",
    "Implementation was seamless and support has been outstanding — VP Finance, Healthcare"
  ];

  return (
    <section className="py-12 bg-[var(--kusava-near-black)] overflow-hidden">
      <div className="relative">
        <motion.div
          className="flex gap-8 whitespace-nowrap"
          animate={{ x: [0, -1920] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {[...quotes, ...quotes, ...quotes].map((quote, i) => (
            <div key={i} className="inline-flex items-center gap-8">
              <span className="text-white text-lg">{quote}</span>
              <span className="text-[var(--kusava-gold)] text-2xl">◆</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function CompetitorComparison() {
  const features = [
    "AI Invoice Capture",
    "Real-Time Dashboards",
    "Automated Approval Routing",
    "ERP Sync",
    "Vendor Management",
    "Implementation Time"
  ];

  return (
    <section className="py-24 bg-[var(--kusava-navy)]">
      <div className="max-w-[1440px] mx-auto px-6">
        <h2 className="font-['Poppins'] text-4xl md:text-5xl font-bold text-white text-center mb-16">
          Everything. One Platform. No Stitching.
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-[var(--kusava-cyan)]/20">
                <th className="p-4 text-left text-white font-['Poppins'] font-semibold">Feature</th>
                <th className="p-4 text-center bg-[var(--kusava-cyan)]/10 border-l-4 border-[var(--kusava-cyan)]">
                  <span className="text-[var(--kusava-gold)] font-['Poppins'] font-bold">Kusava</span>
                </th>
                <th className="p-4 text-center text-[var(--kusava-slate)]">Legacy AP Tools</th>
                <th className="p-4 text-center text-[var(--kusava-slate)]">Spreadsheets</th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, i) => (
                <tr key={i} className="border-b border-[var(--kusava-cyan)]/10">
                  <td className="p-4 text-white">{feature}</td>
                  <td className="p-4 text-center bg-[var(--kusava-cyan)]/5">
                    <Check className="w-6 h-6 text-[var(--kusava-cyan)] mx-auto" />
                  </td>
                  <td className="p-4 text-center">
                    {i < 2 ? <X className="w-6 h-6 text-[var(--kusava-slate)]/50 mx-auto" /> : <Check className="w-6 h-6 text-[var(--kusava-slate)]/50 mx-auto" />}
                  </td>
                  <td className="p-4 text-center">
                    <X className="w-6 h-6 text-[var(--kusava-slate)]/50 mx-auto" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function CaseStudyCards() {
  const caseStudies = [
    {
      tags: ["Finance", "Enterprise"],
      title: "AI automation cut invoice processing time by 80% for a mid-market finance firm",
      metric: "80%"
    },
    {
      tags: ["SaaS", "Growth Stage"],
      title: "Real-time dashboards reduced month-end close from 10 days to 2",
      metric: "80%"
    },
    {
      tags: ["Retail", "Multi-Entity"],
      title: "Replaced 3 AP tools with Kusava. Saved $120K in year one",
      metric: "$120K"
    }
  ];

  return (
    <section className="py-24 bg-[var(--kusava-near-black)]">
      <div className="max-w-[1440px] mx-auto px-6">
        <h2 className="font-['Poppins'] text-4xl md:text-5xl font-bold text-white text-center mb-16">
          Proven Results
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {caseStudies.map((study, i) => (
            <motion.div
              key={i}
              className="p-8 bg-[var(--kusava-navy)] rounded-lg border border-transparent hover:border-[var(--kusava-cyan)] transition-all group relative overflow-hidden"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
            >
              <div className="flex gap-2 mb-4">
                {study.tags.map((tag, j) => (
                  <span key={j} className="px-3 py-1 bg-[var(--kusava-navy)] border border-[var(--kusava-gold)] text-[var(--kusava-gold)] rounded-full text-sm">
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-white text-lg mb-6">{study.title}</p>

              <motion.div
                className="text-[var(--kusava-gold)] font-semibold opacity-0 group-hover:opacity-100 transition-opacity"
                initial={{ y: 20 }}
                whileHover={{ y: 0 }}
              >
                Read Case Study →
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQPreview() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How long does implementation take?",
      answer: "Full implementation is guaranteed within 30 days. Most customers are up and running within the first week."
    },
    {
      question: "Which ERPs do you integrate with?",
      answer: "We integrate with QuickBooks, NetSuite, Xero, Sage Intacct, Workday, Oracle, and most major ERP systems."
    },
    {
      question: "What's included in the platform?",
      answer: "Kusava includes both Cascade (AP automation) and Currents (real-time analytics) in one unified platform."
    }
  ];

  return (
    <section className="py-24 bg-[var(--kusava-navy)]">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="font-['Poppins'] text-4xl md:text-5xl font-bold text-white text-center mb-16">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-[var(--kusava-cyan)]/20 rounded-lg overflow-hidden">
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
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link to="/faqs" className="text-[var(--kusava-cyan)] hover:text-[var(--kusava-gold)] font-semibold">
            View All FAQs →
          </Link>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-32 bg-gradient-to-b from-[var(--kusava-navy)] to-[var(--kusava-near-black)] relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-gradient opacity-30" style={{
        background: 'radial-gradient(circle at center, rgba(0,180,216,0.15) 0%, rgba(234,167,1,0.1) 50%, transparent 100%)'
      }}/>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="font-['Poppins'] text-5xl md:text-6xl font-bold text-white mb-6">
          Your Finance Team Deserves Better Tools.
        </h2>

        <p className="text-xl text-[var(--kusava-slate)] mb-8">
          Book a 30-minute demo and see Kusava automate your entire AP workflow live.
        </p>

        <button className="px-12 py-5 bg-[var(--kusava-cyan)] text-black rounded-lg hover:scale-105 hover:brightness-110 transition-all relative overflow-hidden group font-semibold text-lg mb-6">
          <span className="relative z-10">Book a Demo</span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[3s] group-hover:duration-1000"/>
        </button>

        <p className="text-[var(--kusava-gold)]">
          No credit card. No commitment. Full implementation in 30 days.
        </p>
      </div>
    </section>
  );
}
