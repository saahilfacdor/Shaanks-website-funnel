'use client';

import { motion } from 'framer-motion';
import { Check, Star, Shield, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

const packages = [
  {
    name: 'Landing Page Refresh',
    badge: 'Quick Win',
    price: '₹40,000',
    period: 'One-time payment',
    tagline: 'Perfect for: Product validation & lead generation',
    features: [
      '1 high-converting landing page',
      'Mobile-first responsive design',
      'CRO-optimized layout & copy',
      'Contact form integration',
      '2 revision rounds',
      '7-day delivery',
      '30-day support',
    ],
    bestFor: [
      'Testing new product/service',
      'Running paid ad campaigns',
      'Single-page needs',
      'Budget-conscious startups',
    ],
    highlighted: false,
  },
  {
    name: 'Full Website Redesign',
    badge: 'RECOMMENDED',
    price: '₹80,000',
    period: 'Best value',
    tagline: 'Perfect for: Established businesses ready to scale',
    features: [
      'Up to 7 pages redesigned',
      'Complete brand refresh',
      'CRO + SEO optimization',
      'CMS integration (Webflow/Framer)',
      'Contact forms + integrations',
      'Blog setup (if needed)',
      '3 revision rounds',
      '14-day delivery',
      '60-day priority support',
    ],
    bestFor: [
      'Growing DTC brands',
      'Service businesses scaling',
      'Complete online presence',
      'Long-term brand building',
    ],
    highlighted: true,
  },
  {
    name: '3D Interactive Experience',
    badge: 'Premium',
    price: '₹2,00,000',
    period: 'Premium investment',
    tagline: 'Perfect for: Luxury brands & product showcases',
    features: [
      'Everything in Full Redesign',
      '3D product visualizations',
      'Interactive animations',
      'Scroll-triggered effects',
      'Custom illustrations',
      'Motion design elements',
      'Complete design system',
      '5 revision rounds',
      '21-day delivery',
      '90-day dedicated support',
    ],
    bestFor: [
      'Luxury & premium brands',
      'Product-focused companies',
      'Cutting-edge tech brands',
      'High-budget campaigns',
    ],
    highlighted: false,
  },
];

const comparisonFeatures = [
  { feature: 'Pages Included', values: ['1', 'Up to 7', 'Up to 10'] },
  { feature: 'Design Rounds', values: ['2', '3', '5'] },
  { feature: 'CMS Integration', values: ['❌', '✅', '✅'] },
  { feature: 'Brand Refresh', values: ['Basic', 'Complete', 'Premium'] },
  { feature: 'Advanced Animations', values: ['❌', 'Basic', '✅ 3D'] },
  { feature: 'SEO Optimization', values: ['Basic', '✅ Full', '✅ Full'] },
  { feature: 'Delivery Timeline', values: ['7 days', '14 days', '21 days'] },
  { feature: 'Support Period', values: ['30 days', '60 days', '90 days'] },
  { feature: 'Revisions', values: ['2 rounds', '3 rounds', '5 rounds'] },
];

const testimonials = [
  {
    quote:
      'Shaanks redesigned our site in 10 days. Conversion rate jumped from 1.8% to 4.2%. ROI in the first month.',
    author: 'Priya Sharma',
    company: 'Founder @ Nourish Foods',
  },
  {
    quote:
      'The 3D product showcase blew our minds. We went from "nice website" to "luxury brand" overnight. Worth every rupee.',
    author: 'Arjun Mehta',
    company: 'CEO @ Luxe Watches',
  },
];

export default function SolutionsPage() {
  const router = useRouter();

  const fadeUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
    viewport: { once: true, margin: '-100px' },
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Section 1: Headline */}
      <section className="pt-20 pb-12 md:pt-32 md:pb-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.p
            className="text-sm md:text-base font-semibold text-[#FF5C00] uppercase tracking-wider mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Choose Your Package
          </motion.p>
          <motion.h1
            className="text-4xl md:text-6xl font-bold text-[#0F0F0F] mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Website Transformation <span className="text-[#FF5C00]">[Made Simple]</span>
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-[#6B6B6B]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Fixed pricing. No surprises. All packages include strategy, design, and support.
          </motion.p>
        </div>
      </section>

      {/* Section 2: Pricing Cards */}
      <section className="py-12 md:py-20 bg-[#F7F7F7]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.15 } },
            }}
            viewport={{ once: true, margin: '-100px' }}
          >
            {packages.map((pkg, idx) => (
              <motion.div
                key={idx}
                className={`relative rounded-3xl p-12 transition-all ${
                  pkg.highlighted
                    ? 'bg-white border-4 border-[#FF5C00] shadow-2xl scale-100'
                    : 'bg-white border-2 border-[#E5E5E5]'
                }`}
                variants={fadeUp}
                whileHover={pkg.highlighted ? { y: -12, scale: 1.02 } : { y: -4 }}
              >
                {/* Badge */}
                <div
                  className={`inline-block px-4 py-2 rounded-full text-xs font-bold mb-6 ${
                    pkg.highlighted
                      ? 'bg-[#FF5C00] text-white'
                      : 'bg-[#E5E5E5] text-[#0F0F0F]'
                  }`}
                >
                  {pkg.badge}
                </div>

                {/* Badge Animation for Recommended */}
                {pkg.highlighted && (
                  <motion.div
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-full h-full pointer-events-none"
                    animate={{
                      boxShadow: [
                        `0 0 20px rgba(255, 92, 0, 0.3)`,
                        `0 0 30px rgba(255, 92, 0, 0.6)`,
                        `0 0 20px rgba(255, 92, 0, 0.3)`,
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}

                {/* Content */}
                <h3
                  className={`${
                    pkg.highlighted ? 'text-3xl' : 'text-2xl'
                  } font-bold text-[#0F0F0F] mb-2`}
                >
                  {pkg.name}
                </h3>
                <p className="text-[#6B6B6B] italic mb-6">{pkg.tagline}</p>

                <div className="mb-6">
                  <div
                    className={`${
                      pkg.highlighted ? 'text-5xl' : 'text-4xl'
                    } font-black ${
                      pkg.highlighted ? 'text-[#FF5C00]' : 'text-[#0F0F0F]'
                    }`}
                  >
                    {pkg.price}
                  </div>
                  <p className={`text-sm ${
                    pkg.highlighted ? 'text-[#FF5C00]' : 'text-[#6B6B6B]'
                  } font-semibold`}>
                    {pkg.period}
                  </p>
                </div>

                <div
                  className={`h-1 mb-6 ${
                    pkg.highlighted ? 'bg-[#FF5C00]' : 'bg-[#E5E5E5]'
                  }`}
                />

                {/* Features */}
                <div className="mb-8">
                  <p className="font-semibold text-[#0F0F0F] mb-4">What's Included</p>
                  <ul className="space-y-3">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check
                          className="w-5 h-5 text-[#FF5C00] flex-shrink-0 mt-0.5"
                          style={{ color: '#FF5C00' }}
                        />
                        <span className="text-[#0F0F0F]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Best For */}
                <div className="mb-8">
                  <p className="font-semibold text-[#6B6B6B] mb-3">Best For</p>
                  <ul className="space-y-2">
                    {pkg.bestFor.map((item, i) => (
                      <li key={i} className="text-sm text-[#6B6B6B] flex items-start gap-2">
                        <span className="text-[#FF5C00] mt-1">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Button */}
                <motion.button
                  onClick={() => {
                    // Placeholder for package selection
                    console.log(`Selected: ${pkg.name}`);
                  }}
                  className={`w-full py-4 rounded-lg font-bold text-lg transition-all ${
                    pkg.highlighted
                      ? 'bg-gradient-to-r from-[#FF6B00] to-[#FF5C00] text-white hover:shadow-xl'
                      : 'bg-[#F7F7F7] text-[#0F0F0F] hover:bg-[#E5E5E5]'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Select {pkg.name === 'Full Website Redesign' ? 'Full Redesign' : pkg.name}
                  {pkg.highlighted && ' →'}
                </motion.button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 3: Comparison Table */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center text-[#0F0F0F] mb-16"
            {...fadeUp}
          >
            Compare All Packages
          </motion.h2>

          <motion.div
            className="overflow-x-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <table className="w-full">
              <thead>
                <tr className="bg-[#0F0F0F] text-white sticky top-0">
                  <th className="px-6 py-4 text-left font-semibold">Feature</th>
                  <th className="px-6 py-4 text-left font-semibold">Landing Page</th>
                  <th className="px-6 py-4 text-left font-semibold">Full Redesign</th>
                  <th className="px-6 py-4 text-left font-semibold">3D Experience</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, idx) => (
                  <motion.tr
                    key={idx}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F7F7]'}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    viewport={{ once: true, margin: '-100px' }}
                  >
                    <td className="px-6 py-4 font-semibold text-[#0F0F0F]">
                      {row.feature}
                    </td>
                    {row.values.map((value, i) => (
                      <td key={i} className="px-6 py-4 text-[#6B6B6B]">
                        {value.includes('✅') ? (
                          <span className="text-[#10B981]">{value}</span>
                        ) : value.includes('❌') ? (
                          <span className="text-[#6B6B6B]">{value}</span>
                        ) : (
                          value
                        )}
                      </td>
                    ))}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Section 4: Calendly CTA */}
      <section className="py-20 md:py-32 bg-[#F7F7F7]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-[#0F0F0F] mb-4"
            {...fadeUp}
          >
            Book Your <span className="text-[#FF5C00]">[Strategy Call]</span>
          </motion.h2>
          <motion.p
            className="text-lg text-[#6B6B6B] mb-12"
            {...fadeUp}
          >
            30-minute consultation to discuss your project (completely free)
          </motion.p>

          {/* Calendly Embed or Fallback */}
          <motion.div
            className="mb-12 bg-white rounded-2xl shadow-lg p-8"
            {...fadeUp}
          >
            <div className="text-center">
              <p className="text-lg text-[#0F0F0F] font-semibold mb-6">
                📅 Calendly Integration Ready
              </p>
              <button
                onClick={() => window.open('https://calendly.com', '_blank')}
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#FF6B00] to-[#FF5C00] text-white font-bold rounded-lg hover:shadow-xl transition-all"
              >
                Schedule Your Free Strategy Call
                <ArrowRight className="w-5 h-5" />
              </button>
              <p className="text-sm text-[#6B6B6B] mt-6">
                Set NEXT_PUBLIC_CALENDLY_URL in .env to embed your Calendly
              </p>
            </div>
          </motion.div>

          {/* What We'll Cover */}
          <motion.div
            className="bg-white rounded-2xl p-8 text-left"
            {...fadeUp}
          >
            <p className="font-semibold text-[#0F0F0F] mb-6">What we'll cover:</p>
            <ul className="space-y-3">
              {[
                'Review your website assessment',
                'Discuss your specific needs',
                'Recommend the best package',
                'Answer all your questions',
                'Provide timeline estimate',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#FF5C00] flex-shrink-0 mt-0.5" />
                  <span className="text-[#0F0F0F]">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Section 5: Trust Signals */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Testimonials */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.12 } },
              }}
              viewport={{ once: true, margin: '-100px' }}
            >
              <h3 className="text-3xl font-bold text-[#0F0F0F] mb-8">
                What Our Clients Say
              </h3>
              <div className="space-y-6">
                {testimonials.map((testimonial, i) => (
                  <motion.div
                    key={i}
                    className="bg-[#F7F7F7] rounded-2xl p-8"
                    variants={fadeUp}
                  >
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, j) => (
                        <Star
                          key={j}
                          className="w-5 h-5 fill-[#FF5C00] text-[#FF5C00]"
                        />
                      ))}
                    </div>
                    <p className="text-lg italic text-[#0F0F0F] mb-4">
                      "{testimonial.quote}"
                    </p>
                    <p className="font-semibold text-[#0F0F0F]">
                      {testimonial.author}
                    </p>
                    <p className="text-sm text-[#6B6B6B]">{testimonial.company}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Stats & Guarantee */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.12 } },
              }}
              viewport={{ once: true, margin: '-100px' }}
            >
              <h3 className="text-3xl font-bold text-[#0F0F0F] mb-8">Why Choose Us</h3>

              {/* Stats */}
              <div className="space-y-6 mb-8">
                {[
                  { number: '50+', label: 'Brands Transformed' },
                  { number: '4.9/5', label: 'Average Rating' },
                  { number: '100%', label: 'On-Time Delivery' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    className="bg-gradient-to-r from-[#FF6B00]/10 to-[#FF5C00]/10 rounded-2xl p-6"
                    variants={fadeUp}
                  >
                    <p className="text-4xl font-black text-[#FF5C00]">
                      {stat.number}
                    </p>
                    <p className="text-[#0F0F0F] font-semibold">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Guarantee */}
              <motion.div
                className="border-2 border-[#FF5C00] bg-orange-50 rounded-2xl p-8"
                variants={fadeUp}
              >
                <div className="flex items-start gap-4">
                  <Shield className="w-8 h-8 text-[#FF5C00] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-[#0F0F0F] text-lg mb-2">
                      100% Satisfaction Guarantee
                    </p>
                    <p className="text-[#6B6B6B]">
                      If you're not happy with the first draft, we'll revise until you are.
                      No questions asked.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
