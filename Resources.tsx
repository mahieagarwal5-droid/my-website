import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Clock, ArrowRight } from 'lucide-react';

export function Resources() {
  const articles = [
    {
      category: "Finance Automation",
      title: "The Complete Guide to AP Automation",
      excerpt: "Learn how to transform your accounts payable process with modern automation tools and best practices.",
      readTime: "8 min read",
      image: "Article 1"
    },
    {
      category: "Best Practices",
      title: "5 Signs Your Finance Team Needs Better Tools",
      excerpt: "Discover the warning signs that indicate it's time to upgrade your finance technology stack.",
      readTime: "6 min read",
      image: "Article 2"
    },
    {
      category: "Case Studies",
      title: "How We Cut Invoice Processing Time by 80%",
      excerpt: "A mid-market finance firm shares their journey to fully automated AP workflows.",
      readTime: "10 min read",
      image: "Article 3"
    },
    {
      category: "Analytics",
      title: "Real-Time Financial Dashboards: A Practical Guide",
      excerpt: "Transform your financial reporting from monthly snapshots to real-time intelligence.",
      readTime: "7 min read",
      image: "Article 4"
    },
    {
      category: "ERP Integration",
      title: "Connecting Kusava to Your ERP: What to Expect",
      excerpt: "Step-by-step guide to integrating Kusava with QuickBooks, NetSuite, Xero, and more.",
      readTime: "5 min read",
      image: "Article 5"
    },
    {
      category: "Industry Insights",
      title: "The Future of Finance Automation in 2026",
      excerpt: "Trends and predictions shaping the next generation of fintech solutions.",
      readTime: "9 min read",
      image: "Article 6"
    }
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
            Resources & Insights
          </motion.h1>

          <motion.p
            className="text-xl text-[var(--kusava-slate)] text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Stay informed with the latest insights on finance automation, best practices, and industry trends
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, i) => (
              <motion.div
                key={i}
                className="bg-[var(--kusava-near-black)] rounded-lg overflow-hidden border border-transparent hover:border-[var(--kusava-cyan)] transition-all group"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="aspect-video bg-[var(--kusava-slate)]/20 flex items-center justify-center overflow-hidden">
                  <motion.div
                    className="text-[var(--kusava-slate)]"
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.4 }}
                  >
                    {article.image}
                  </motion.div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-[var(--kusava-navy)] border border-[var(--kusava-gold)] text-[var(--kusava-gold)] rounded-full text-sm">
                      {article.category}
                    </span>
                    <div className="flex items-center gap-1 text-[var(--kusava-slate)] text-sm">
                      <Clock className="w-4 h-4" />
                      {article.readTime}
                    </div>
                  </div>

                  <h3 className="font-['Poppins'] text-xl font-semibold text-white mb-3 group-hover:text-[var(--kusava-cyan)] transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-[var(--kusava-slate)] mb-4">
                    {article.excerpt}
                  </p>

                  <Link
                    to="/resources/article"
                    className="inline-flex items-center gap-2 text-[var(--kusava-cyan)] hover:text-[var(--kusava-gold)] font-semibold group/link"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
