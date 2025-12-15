'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { getClassificationColor, getClassificationGrade, getClassificationEmoji } from '@/lib/utils';

const mockBreakdown = [
  {
    icon: '⚡',
    category: 'Speed',
    score: 12,
    max: 25,
    issue: 'Your page load time is 4.2 seconds. Google recommends under 2.5 seconds for optimal SEO and conversions.',
  },
  {
    icon: '🎨',
    category: 'Design',
    score: 15,
    max: 25,
    issue: 'Visual hierarchy is weak. Headlines lack impact, and CTAs don\'t stand out enough to drive action.',
  },
  {
    icon: '📱',
    category: 'Mobile',
    score: 18,
    max: 25,
    issue: 'Mobile experience is acceptable but not optimized. Touch targets are small and spacing could be improved.',
  },
  {
    icon: '💰',
    category: 'Conversions',
    score: 10,
    max: 25,
    issue: 'Your homepage has no clear call-to-action above the fold. Visitors are leaving without taking action.',
  },
];

const mockLeaks = [
  {
    number: 1,
    title: 'Slow Mobile Speed',
    description:
      'Your mobile page loads in 5.8 seconds. For every 1-second delay, conversion rates drop by 7%. You\'re losing mobile visitors before they even see your offer.',
    cost: '₹15,000/month in lost mobile conversions',
  },
  {
    number: 2,
    title: 'Weak Call-to-Actions',
    description:
      'Your homepage has no visible CTA above the fold. Visitors don\'t know what action to take, so they leave. Your bounce rate is likely 60%+.',
    cost: '₹22,000/month in missed opportunities',
  },
  {
    number: 3,
    title: 'Poor Trust Signals',
    description:
      'No testimonials, case studies, or social proof visible. Visitors question your credibility. Without trust, they won\'t convert even if interested.',
    cost: '₹18,000/month in conversion rate loss',
  },
];

function ResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const score = parseInt(searchParams.get('score') || '0');
  const classification = searchParams.get('classification') || 'Cold';
  const competitorUrl = searchParams.get('competitor') || '';

  const color = getClassificationColor(classification);
  const grade = getClassificationGrade(classification);
  const emoji = getClassificationEmoji(classification);

  useEffect(() => {
    const loadAnalysis = async () => {
      // Simulate loading
      setTimeout(() => {
        setAnalysis({ breakdown: mockBreakdown, leaks: mockLeaks });
        setLoading(false);
      }, 1000);
    };

    loadAnalysis();
  }, []);

  const fadeUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
    viewport: { once: true, margin: '-100px' },
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Section 1: Hero */}
      <motion.section
        className="bg-[#0F0F0F] text-white py-24 md:py-32"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-sm md:text-base font-semibold text-[#FF5C00] uppercase tracking-wider mb-4">
              Your Website Transformation Report
            </p>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Here's What's{' '}
              <span className="text-[#FF5C00]">[Holding You Back]</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300">
              Based on your 15 responses, we analyzed your website situation
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Section 2: Grade Display */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <div
              className="w-60 h-60 mx-auto rounded-full border-8 flex flex-col items-center justify-center"
              style={{ borderColor: color }}
            >
              <div className="text-7xl font-black" style={{ color }}>
                {grade}
              </div>
              <p className="text-lg text-gray-500 mt-2">{score}/80 Points</p>
            </div>
          </motion.div>

          <motion.div
            className="inline-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <div
              className="px-6 py-3 rounded-full font-semibold text-white text-lg inline-block"
              style={{ backgroundColor: color }}
            >
              {classification} {emoji}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 3: Breakdown Cards */}
      <section className="py-20 md:py-32 bg-[#F7F7F7]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center text-[#0F0F0F] mb-16"
            {...fadeUp}
          >
            Your Website Health Breakdown
          </motion.h2>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="h-64 bg-white rounded-2xl animate-pulse"
                />
              ))}
            </div>
          ) : (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              initial="hidden"
              whileInView="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.1 } },
              }}
              viewport={{ once: true, margin: '-100px' }}
            >
              {mockBreakdown.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md hover:border-[#FF5C00] border-2 border-transparent transition-all"
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                >
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-2xl font-bold text-[#0F0F0F] mb-4">
                    {item.category}
                  </h3>
                  <div className="mb-4">
                    <div className="w-full h-3 bg-[#E5E5E5] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-[#FF6B00] to-[#FF5C00]"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(item.score / item.max) * 100}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        viewport={{ once: true }}
                      />
                    </div>
                    <p className="text-sm text-[#6B6B6B] mt-2">
                      {item.score}/{item.max}
                    </p>
                  </div>
                  <p className="text-base text-[#6B6B6B] leading-relaxed">
                    {item.issue}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Section 4: Competitor Comparison */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center text-[#0F0F0F] mb-4"
            {...fadeUp}
          >
            How You Compare to <span className="text-[#FF5C00]">[Competitor]</span>
          </motion.h2>
          <motion.p
            className="text-center text-lg text-[#6B6B6B] mb-12"
            {...fadeUp}
          >
            Based on the competitor you provided
          </motion.p>

          <motion.div
            className="overflow-x-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <table className="w-full">
              <thead>
                <tr className="bg-[#0F0F0F] text-white">
                  <th className="px-6 py-4 text-left font-semibold">Metric</th>
                  <th className="px-6 py-4 text-left font-semibold">Your Site</th>
                  <th className="px-6 py-4 text-left font-semibold">Competitor</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { metric: 'Page Load Speed', yours: '4.2s ❌', theirs: '2.1s ✅' },
                  { metric: 'Mobile Experience', yours: 'Fair ⚠️', theirs: 'Good ✅' },
                  { metric: 'Design Quality', yours: 'Outdated ❌', theirs: 'Modern ✅' },
                  { metric: 'Conversion Optimization', yours: 'Weak CTAs ❌', theirs: 'Strong CTAs ✅' },
                ].map((row, idx) => (
                  <motion.tr
                    key={idx}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F7F7]'}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    viewport={{ once: true, margin: '-100px' }}
                  >
                    <td className="px-6 py-4 font-semibold text-[#0F0F0F]">
                      {row.metric}
                    </td>
                    <td className="px-6 py-4 text-[#6B6B6B]">{row.yours}</td>
                    <td className="px-6 py-4 text-[#6B6B6B]">{row.theirs}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Section 5: Conversion Leaks */}
      <section className="py-20 md:py-32 bg-[#0F0F0F] text-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-16"
            {...fadeUp}
          >
            <span className="text-[#FF5C00]">[3 Revenue-Draining Issues]</span> We
            Found
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.12 } },
            }}
            viewport={{ once: true, margin: '-100px' }}
          >
            {mockLeaks.map((leak, idx) => (
              <motion.div
                key={idx}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-[#FF5C00] transition-all"
                variants={fadeUp}
                whileHover={{ y: -8, borderColor: '#FF5C00' }}
              >
                <AlertCircle className="w-8 h-8 text-[#EF4444] mb-4" />
                <div className="inline-block bg-[#EF4444] text-white px-3 py-1 rounded-full text-xs font-bold mb-4">
                  LEAK #{leak.number}
                </div>
                <h3 className="text-2xl font-bold mb-4">{leak.title}</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {leak.description}
                </p>
                <div
                  className="bg-orange-500/20 border border-[#FF5C00] rounded-lg p-4"
                  style={{ borderColor: '#FF5C00' }}
                >
                  <p className="text-white font-semibold">{leak.cost}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 6: CTA */}
      <motion.section
        className="py-20 md:py-32 bg-[#FF5C00] text-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: '-100px' }}
      >
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to <span className="text-white">[Fix These Issues?]</span>
          </h2>
          <p className="text-xl text-white/90 mb-12">
            3 packages tailored to your needs and budget
          </p>
          <motion.button
            onClick={() => router.push('/solutions')}
            className="inline-block px-10 py-5 bg-white text-[#FF5C00] font-bold text-xl rounded-lg hover:bg-gray-100 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            See Your Redesign Options <ArrowRight className="inline ml-2" />
          </motion.button>
          <p className="text-white/70 text-sm mt-6">Takes 2 minutes to review</p>
        </div>
      </motion.section>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center">Loading...</div>}>
      <ResultsContent />
    </Suspense>
  );
}
