'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  Shield,
  DollarSign,
  TrendingUp,
  CheckCircle,
  Users,
  Phone,
  Mail,
  MapPin,
  Target,
  AlertTriangle,
  FileText,
  BarChart3,
  Calendar,
  Satellite,
} from 'lucide-react'
import { MarketingFooter } from '@/components/marketing/footer'
import { HOME_FAQS } from '@/lib/home-faqs'
import { MarketingNav } from '@/components/layout/marketing-nav'

export default function MarketingHomePage() {
  // const [activeTestimonial] = useState(0)

  const reportContents = [
    {
      title: "GMAX at every test point",
      detail: "Measured to the ASTM F1936 method, with any point above the Synthetic Turf Council's 165G recommendation flagged."
    },
    {
      title: "Infill depth and surface condition",
      detail: "Depth readings at each test point so compaction and migration show up before they become a hard spot."
    },
    {
      title: "A summary administrators can use",
      detail: "Plain-language pass, watch, or act ratings to hand to a superintendent, board, or insurer."
    }
  ]

  return (
    <div className="min-h-screen overflow-x-clip bg-white">
      <MarketingNav />

      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        {/* Background Image with Navy Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full" style={{
            backgroundImage: `url('/aidan-tottori-3zIZZ-9yIhM-unsplash.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 35%'
          }} />
          {/* Lighter navy gradient overlay to show field photo */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0D1B2A]/70 via-[#0D1B2A]/55 to-[#1E88E5]/45" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-8">
                <span className="inline-flex items-center bg-white/15 text-white border border-white/30 px-5 py-2 rounded-full text-sm font-semibold backdrop-blur-sm">
                  Based in Dallas-Fort Worth
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Independent GMAX and Turf Field Testing{' '}
                <span className="block text-[#4FA9F5] mt-2">for Texas schools and cities</span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
                We measure hardness, traction and infill depth on your turf fields twice a year, then give you every reading in writing. We don’t sell cleaning or repairs, so the numbers are the product.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link href="/schedule-assessment">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="text-white px-10 py-4 rounded-lg text-lg font-bold transition-all shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 w-full sm:w-auto"
                    style={{ background: '#1E88E5' }}
                  >
                    <Calendar className="w-5 h-5" />
                    <span>Get Your Free Quote</span>
                  </motion.button>
                </Link>
                <Link href="#platform">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white px-10 py-4 rounded-lg text-lg font-bold transition-all hover:bg-white/20 flex items-center justify-center space-x-2 w-full sm:w-auto"
                  >
                    <BarChart3 className="w-5 h-5" />
                    <span>View Platform</span>
                  </motion.button>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300">
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 rounded-full bg-[#43B02A] flex items-center justify-center">
                    <CheckCircle className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span>Independent 3rd Party Testing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 rounded-full bg-[#43B02A] flex items-center justify-center">
                    <CheckCircle className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span>ASTM F1936 method</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-[#0D1B2A] mb-6">Sample field results</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-[#43B02A]/5 to-[#43B02A]/10 rounded-xl border border-[#43B02A]/20">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-[#43B02A] rounded-lg flex items-center justify-center shadow-sm">
                          <CheckCircle className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-[#0D1B2A]">GMAX Safety</p>
                          <p className="text-sm text-gray-600">118 (Excellent)</p>
                        </div>
                      </div>
                      <TrendingUp className="w-5 h-5 text-[#43B02A]" />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-[#1E88E5]/5 to-[#1E88E5]/10 rounded-xl border border-[#1E88E5]/20">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-[#1E88E5] rounded-lg flex items-center justify-center shadow-sm">
                          <CheckCircle className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-[#0D1B2A]">Shear Factor</p>
                          <p className="text-sm text-gray-600">28.7 Nm (Good)</p>
                        </div>
                      </div>
                      <BarChart3 className="w-5 h-5 text-[#1E88E5]" />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-amber-500/5 to-amber-500/10 rounded-xl border border-amber-500/20">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center shadow-sm">
                          <AlertTriangle className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-[#0D1B2A]">Infill Depth</p>
                          <p className="text-sm text-gray-600">12.3mm (Monitor)</p>
                        </div>
                      </div>
                      <Target className="w-5 h-5 text-amber-500" />
                    </div>
                  </div>
                </div>

                <div className="p-5 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200">
                  <h4 className="font-bold text-[#0D1B2A] mb-3 flex items-center gap-2">
                    <Satellite className="w-5 h-5 text-[#1E88E5]" />
                    What to do next
                  </h4>
                  <ul className="text-sm text-gray-700 space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-[#1E88E5] font-bold mt-0.5">•</span>
                      <span>Infill redistribution recommended within 30 days</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1E88E5] font-bold mt-0.5">•</span>
                      <span>Ask your turf vendor to price the infill work</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1E88E5] font-bold mt-0.5">•</span>
                      <span>Retest the same points afterward</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 right-2 bg-gradient-to-br from-[#1E88E5] to-[#1976D2] text-white p-4 rounded-2xl shadow-xl"
              >
                <Shield className="w-6 h-6" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Short answers for the questions buyers ask first */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0D1B2A] mb-10">Quick answers before you book a test</h2>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
            {[
              { q: 'What does testing cost?', a: '$2,500 per field per year for two visits on a multi-field agreement, or $3,500 for one field tested once.', href: '/resources/gmax-testing-cost', link: 'Compare published prices' },
              { q: 'Does Texas or the UIL require it?', a: 'Not that we could find. Your turf warranty may, and it can set a tighter limit than ASTM does.', href: '/resources/texas-gmax-testing-requirements', link: 'See the rules and sources' },
              { q: 'Our turf vendor tests. Isn’t that enough?', a: 'For routine checks, often yes. For warranty claims, disputes and replacement decisions, use someone who doesn’t do the repair.', href: '/resources/independent-vs-vendor-turf-testing', link: 'Compare the two' },
              { q: 'Who else tests fields in Texas?', a: 'National labs, turf vendors and independent testers like us. Each fits a different job.', href: '/resources/choosing-a-gmax-testing-company', link: 'How to choose' },
            ].map((item) => (
              <div key={item.href} className="border-t border-gray-200 pt-5">
                <h3 className="text-lg font-bold text-[#0D1B2A] mb-2">{item.q}</h3>
                <p className="text-gray-700 mb-3">{item.a}</p>
                <Link href={item.href} className="font-semibold text-[#1565C0] hover:underline">{item.link}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Athlete Safety Section */}
      <section className="py-16 bg-gray-50" id="athlete-safety">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0D1B2A] mb-4">Three measurements, taken on every visit</h2>
          <p className="text-lg text-gray-600 mb-10 max-w-3xl">Each one answers a different question about how the field treats an athlete.</p>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { h: 'GMAX', t: 'How hard is the field when someone lands on it? Every point should read below 200 under ASTM F1936, and 165 or below under the Synthetic Turf Council guideline.', href: '/services/gmax-testing' },
              { h: 'Shear factor', t: 'How strongly does the turf hold a turning cleat? Too little grip and athletes slip. Too much and the knee or ankle takes the load.', href: '/services/shear-factor-testing' },
              { h: 'Infill depth', t: 'Is there still enough infill, and is it where it should be? Thin or packed infill is a common reason a field turns hard.', href: '/services/infill-depth-testing' },
            ].map((m) => (
              <div key={m.h} className="border-t-4 border-[#43B02A] pt-5">
                <h3 className="text-xl font-bold mb-2"><Link href={m.href} className="text-[#0D1B2A] hover:underline">{m.h}</Link></h3>
                <p className="text-gray-700">{m.t}</p>
              </div>
            ))}
          </div>
          <p className="mt-10">
            <Link href="/athlete-safety" className="font-semibold text-[#1565C0] hover:underline">What the research says about turf and injuries</Link>
          </p>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section className="py-20 bg-gray-50" id="solutions">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                A turf field is a major purchase. Most owners have no record of how it is aging.
              </h2>
              <p className="text-xl text-gray-600">
                Of 63 North Texas high school fields CBS Texas checked in 2017, 17 had been tested in the previous two years.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Problems */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-red-50 p-8 rounded-2xl border-2 border-red-100"
            >
              <div className="flex items-center space-x-3 mb-6">
                <AlertTriangle className="w-8 h-8 text-red-500" />
                <h3 className="text-2xl font-bold text-red-800">The Current Reality</h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-red-700">Problems turn up after a complaint or an injury, not before</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-red-700">No dated outside record to show a parent, a board or an insurer</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-red-700">No clear way to tell which field needs work first, or when to replace it</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-red-700">Budget requests with no data behind them</p>
                </div>
              </div>
            </motion.div>

            {/* Solutions */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-green-50 p-8 rounded-2xl border-2 border-green-200"
            >
              <div className="flex items-center space-x-3 mb-6">
                <Shield className="w-8 h-8 text-[#43B02A]" />
                <h3 className="text-2xl font-bold text-green-800">Our Solution</h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#43B02A] mt-1 flex-shrink-0" />
                  <p className="text-green-700">Two independent visits a year, at the same points each time</p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#43B02A] mt-1 flex-shrink-0" />
                  <p className="text-green-700">A year-over-year history for each field, to support maintenance and replacement budgets</p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#43B02A] mt-1 flex-shrink-0" />
                  <p className="text-green-700">Written reports with every reading, the method used and the date</p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#43B02A] mt-1 flex-shrink-0" />
                  <p className="text-green-700">No equipment to buy and no staff to train</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Software Platform Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-2xl border-2 border-gray-200 mb-8"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                See Your Field Data in Real-Time
              </h3>
              <p className="text-gray-600">
                Our software platform gives you instant visibility into field conditions with professional insights
              </p>
            </div>

            {/* Dashboard Mockup */}
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 flex items-center justify-center">
                      <img src="/logo-icon.svg" alt="Field Health Systems" className="w-8 h-8" />
                    </div>
                    <h4 className="font-semibold text-gray-900">Field Health Systems Dashboard</h4>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-[#43B02A] rounded-full"></div>
                    <span className="text-sm text-gray-600">Live Data</span>
                  </div>
                </div>

                {/* Status Overview */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                  <div className="bg-green-50 p-3 rounded-lg text-center">
                    <div className="text-2xl font-bold text-[#43B02A]">4</div>
                    <div className="text-xs text-gray-600">Excellent</div>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-lg text-center">
                    <div className="text-2xl font-bold text-blue-600">2</div>
                    <div className="text-xs text-gray-600">Good</div>
                  </div>
                  <div className="bg-yellow-50 p-3 rounded-lg text-center">
                    <div className="text-2xl font-bold text-yellow-600">1</div>
                    <div className="text-xs text-gray-600">Monitor</div>
                  </div>
                  <div className="bg-red-50 p-3 rounded-lg text-center">
                    <div className="text-2xl font-bold text-red-600">0</div>
                    <div className="text-xs text-gray-600">Critical</div>
                  </div>
                </div>

                {/* Field Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-medium text-gray-900">North Field - Football</h5>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Excellent</span>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">GMAX:</span>
                        <span className="font-medium text-[#43B02A]">118</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Last Test:</span>
                        <span className="text-gray-900">Jan 15, 2025</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-medium text-gray-900">South Field - Soccer</h5>
                      <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">Monitor</span>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Infill Depth:</span>
                        <span className="font-medium text-yellow-600">12.3mm</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Action Due:</span>
                        <span className="font-medium text-yellow-600">30 days</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center bg-gradient-to-r from-[#0D1B2A] to-[#1a2e42] text-white p-12 rounded-2xl shadow-2xl"
          >
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              We test. Your vendor repairs. The numbers settle it.
            </h3>
            <p className="text-xl mb-6 text-gray-300">
              You can hand the same report to your board and your turf company
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service-First Positioning */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/30" id="platform">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[#0D1B2A] mb-6">
                Your results, kept in one place
              </h2>
              <p className="text-xl text-gray-600 mb-6 max-w-3xl mx-auto">
                Every test goes into an online record for each field
              </p>
              <div className="bg-[#1E88E5]/10 border-2 border-[#1E88E5]/30 rounded-xl p-6 max-w-3xl mx-auto">
                <p className="text-[#0D1B2A] font-semibold text-lg">
                  See the latest results and how each field has changed since the last visit
                </p>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
            {/* Professional Service Side */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-lg border-2 border-[#43B02A]/30"
            >
              <div className="flex items-center space-x-3 mb-6">
                <Users className="w-8 h-8 text-[#43B02A]" />
                <h3 className="text-2xl font-bold text-[#0D1B2A]">Independent 3rd Party Testing</h3>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-[#43B02A] flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0D1B2A]">Independent Third-Party Reports</p>
                    <p className="text-sm text-gray-600">A written field condition report from someone who did not install or maintain your turf</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-[#43B02A] flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0D1B2A]">Recognized Test Methods</p>
                    <p className="text-sm text-gray-600">GMAX testing follows ASTM F1936, using the ASTM F355 impact test method</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-[#43B02A] flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0D1B2A]">Unbiased Recommendations</p>
                    <p className="text-sm text-gray-600">No maintenance services to upsell - just objective data and insights</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-[#43B02A] flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0D1B2A]">Documented and Insured</p>
                    <p className="text-sm text-gray-600">Dated reports for every visit, backed by professional liability coverage</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#43B02A]/5 to-[#43B02A]/10 p-5 rounded-xl border border-[#43B02A]/20">
                <p className="text-sm text-[#0D1B2A]">
                  <strong>Professional Service:</strong> We don&apos;t just give you software - we provide expert analysis,
                  immediate response, and professional accountability for athlete safety.
                </p>
              </div>
            </motion.div>

            {/* Technology Platform Side */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-lg border-2 border-[#1E88E5]/30"
            >
              <div className="flex items-center space-x-3 mb-6">
                <BarChart3 className="w-8 h-8 text-[#1E88E5]" />
                <h3 className="text-2xl font-bold text-[#0D1B2A]">Advanced Technology Platform</h3>
              </div>

              {/* App Screenshot Mockup - Laptop */}
              <div className="mb-6">
                <div className="bg-gray-900 rounded-lg p-1 shadow-2xl">
                  <div className="bg-white rounded-md p-3">
                    <div className="flex items-center space-x-2 mb-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-[#43B02A] rounded-full"></div>
                    </div>
                    <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <Shield className="w-5 h-5 text-[#43B02A]" />
                          <span className="font-semibold text-gray-900">Field Health Dashboard</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <div className="w-2 h-2 bg-[#43B02A] rounded-full animate-pulse"></div>
                          <span className="text-xs text-gray-600">Live Data</span>
                        </div>
                      </div>

                      {/* Satellite Field View */}
                      <div className="bg-[#43B02A] rounded-lg p-4 mb-3 relative">
                        <div className="text-white text-center mb-2">
                          <div className="text-xs font-medium">Main Football Field - Satellite View</div>
                        </div>
                        {/* Testing location markers */}
                        <div className="grid grid-cols-3 gap-2">
                          <div className="w-2 h-2 bg-green-400 rounded-full mx-auto"></div>
                          <div className="w-2 h-2 bg-yellow-400 rounded-full mx-auto"></div>
                          <div className="w-2 h-2 bg-green-400 rounded-full mx-auto"></div>
                        </div>
                        <div className="text-xs text-green-100 text-center mt-1">10 Test Locations</div>
                      </div>

                      {/* Metrics */}
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="bg-white rounded p-2">
                          <div className="text-lg font-bold text-[#43B02A]">118.6</div>
                          <div className="text-xs text-gray-600">GMAX</div>
                        </div>
                        <div className="bg-white rounded p-2">
                          <div className="text-lg font-bold text-blue-600">32.75</div>
                          <div className="text-xs text-gray-600">Shear</div>
                        </div>
                        <div className="bg-white rounded p-2">
                          <div className="text-lg font-bold text-purple-600">29mm</div>
                          <div className="text-xs text-gray-600">Infill</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                  <span className="text-gray-700">Results organized by field</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                  <span className="text-gray-700">Clear pass, watch or act status against the limits</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                  <span className="text-gray-700">History that supports maintenance planning</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                  <span className="text-gray-700">Works on a phone</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Mobile App Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-2xl shadow-lg text-center"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Professional Mobile Access</h3>
            <div className="flex justify-center items-center space-x-8">
              {/* Phone Mockup */}
              <div className="relative">
                <div className="w-48 h-96 bg-gray-900 rounded-3xl p-2 shadow-2xl">
                  <div className="w-full h-full bg-white rounded-2xl p-3 overflow-hidden">
                    <div className="text-center mb-3">
                      <div className="w-24 h-1 bg-gray-900 rounded mx-auto mb-3"></div>
                      <div className="flex items-center justify-center space-x-2 mb-3">
                        <Shield className="w-4 h-4 text-[#43B02A]" />
                        <span className="text-sm font-semibold text-gray-900">Field Health</span>
                      </div>
                    </div>

                    {/* Alert notification */}
                    <div className="bg-red-50 border border-red-200 rounded-lg p-2 mb-3">
                      <div className="flex items-center space-x-2">
                        <AlertTriangle className="w-4 h-4 text-red-600" />
                        <div className="text-xs">
                          <div className="font-semibold text-red-800">Safety Alert</div>
                          <div className="text-red-600">Practice Field GMAX: 198</div>
                        </div>
                      </div>
                    </div>

                    {/* Field status cards */}
                    <div className="space-y-2">
                      <div className="bg-green-50 border border-green-200 rounded p-2">
                        <div className="flex items-center justify-between">
                          <div className="text-xs">
                            <div className="font-semibold text-gray-900">Main Field</div>
                            <div className="text-[#43B02A]">GMAX: 118.6</div>
                          </div>
                          <div className="w-3 h-3 bg-[#43B02A] rounded-full"></div>
                        </div>
                      </div>
                      <div className="bg-blue-50 border border-blue-200 rounded p-2">
                        <div className="flex items-center justify-between">
                          <div className="text-xs">
                            <div className="font-semibold text-gray-900">Soccer Field</div>
                            <div className="text-blue-600">GMAX: 100.4</div>
                          </div>
                          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        </div>
                      </div>
                      <div className="bg-red-50 border border-red-200 rounded p-2">
                        <div className="flex items-center justify-between">
                          <div className="text-xs">
                            <div className="font-semibold text-gray-900">Practice Field</div>
                            <div className="text-red-600">GMAX: 198.1</div>
                          </div>
                          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 text-center">
                      <div className="text-xs text-gray-500">Tap for emergency contact</div>
                      <div className="bg-red-600 text-white text-xs py-1 px-3 rounded mt-1">Call Tech</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-left max-w-md">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Instant Safety Alerts</h4>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="w-5 h-5 text-red-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">Critical Threshold Alerts</p>
                      <p className="text-sm text-gray-600">Immediate notifications when GMAX exceeds safety limits</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Phone className="w-5 h-5 text-[#43B02A] mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">Direct Technician Contact</p>
                      <p className="text-sm text-gray-600">One-tap access to contact us when a field needs attention</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <BarChart3 className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">Real-Time Field Status</p>
                      <p className="text-sm text-gray-600">Live updates on all your fields with visual safety indicators</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white" id="services">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Independent 3rd Party Testing & Field Management Platform
              </h2>
              <p className="text-xl text-gray-600">
                Unbiased field testing combined with intelligent software that predicts maintenance needs and optimizes field performance
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Service 1: Professional Technicians */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0 * 0.1 }}
              className="bg-white border-2 border-gray-200 p-8 rounded-2xl hover:border-green-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-[#43B02A]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Independent Field Testing</h3>
              <p className="text-gray-600 mb-4">Unbiased 3rd party testing that follows ASTM methods, with every reading documented</p>

              {/* Field Testing Image Placeholder */}
              <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-4 border border-green-200">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-8 h-8 bg-[#43B02A] rounded-lg flex items-center justify-center">
                    <Target className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Example Testing Session</p>
                    <p className="text-xs text-gray-600">North Field - Football</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">GMAX Reading:</span>
                    <span className="font-medium text-[#43B02A]">118 (Excellent)</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Technician:</span>
                    <span className="font-medium">Sample data</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-[#43B02A] h-2 rounded-full" style={{width: '85%'}}></div>
                  </div>
                  <p className="text-xs text-gray-500">Assessment: 85% complete</p>
                </div>
              </div>
            </motion.div>

            {/* Service 2: Data Analytics Platform */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1 * 0.1 }}
              className="bg-white border-2 border-gray-200 p-8 rounded-2xl hover:border-green-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <BarChart3 className="w-6 h-6 text-[#43B02A]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Data Analytics Platform</h3>
              <p className="text-gray-600 mb-4">An online record of every test, so you can compare a field with its own history</p>

              {/* Dashboard Screenshot Mockup */}
              <div className="bg-white rounded-lg border-2 border-gray-200 p-3">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-900 text-sm">Field Health Dashboard</h4>
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-[#43B02A] rounded-full"></div>
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="bg-green-50 p-2 rounded text-center">
                    <div className="text-lg font-bold text-[#43B02A]">4</div>
                    <div className="text-xs text-gray-600">Excellent</div>
                  </div>
                  <div className="bg-blue-50 p-2 rounded text-center">
                    <div className="text-lg font-bold text-blue-600">2</div>
                    <div className="text-xs text-gray-600">Good</div>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-[#43B02A] rounded-full"></div>
                    <div className="flex-1 bg-gray-200 h-1 rounded-full">
                      <div className="bg-[#43B02A] h-1 rounded-full" style={{width: '75%'}}></div>
                    </div>
                    <span className="text-xs text-gray-600">75%</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div className="flex-1 bg-gray-200 h-1 rounded-full">
                      <div className="bg-blue-500 h-1 rounded-full" style={{width: '60%'}}></div>
                    </div>
                    <span className="text-xs text-gray-600">60%</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Service 3: Professional Reports */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 2 * 0.1 }}
              className="bg-white border-2 border-gray-200 p-8 rounded-2xl hover:border-green-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <FileText className="w-6 h-6 text-[#43B02A]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Written Reports</h3>
              <p className="text-gray-600 mb-4">Every reading, what it means, and what to ask your maintenance vendor to do next</p>

              {/* Report Preview */}
              <div className="bg-white rounded-lg border-2 border-gray-200 p-3">
                <div className="flex items-center space-x-2 mb-3">
                  <FileText className="w-4 h-4 text-[#43B02A]" />
                  <span className="font-medium text-sm text-gray-900">Q1 2025 Field Report</span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Executive Summary</span>
                    <CheckCircle className="w-3 h-3 text-[#43B02A]" />
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Field Performance Data</span>
                    <CheckCircle className="w-3 h-3 text-[#43B02A]" />
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Maintenance Calendar</span>
                    <CheckCircle className="w-3 h-3 text-[#43B02A]" />
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Budget Planning</span>
                    <CheckCircle className="w-3 h-3 text-[#43B02A]" />
                  </div>
                </div>
                <div className="mt-3 pt-2 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">12 pages • PDF</span>
                    <span className="text-xs font-medium" style={{ color: '#43B02A' }}>Ready for Review</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* What's Included */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gray-50 p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">What&apos;s Included in Every Assessment</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Target, title: "GMAX Testing", desc: "Shock absorption measurement" },
                { icon: BarChart3, title: "Shear Factor", desc: "Traction and safety analysis" },
                { icon: MapPin, title: "Infill Depth", desc: "Coverage and distribution check" },
                { icon: FileText, title: "Visual Inspection", desc: "Seams, drainage, wear patterns" }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-8 h-8 text-[#43B02A]" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gradient-to-br from-white to-gray-50" id="pricing">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[#0D1B2A] mb-4">
                Simple, Per-Field Pricing
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                One report is a snapshot. A testing agreement shows how your fields change over time.
              </p>
              <p className="text-lg text-[#1E88E5] mt-3 font-semibold">
                Save with more fields and longer agreements
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* One-Time Testing */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-lg border-2 border-gray-200"
            >
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-[#0D1B2A] mb-2">One-Time Testing</h3>
                <div className="text-4xl font-bold bg-gradient-to-r from-[#1E88E5] to-[#1976D2] bg-clip-text text-transparent mb-2">$3,500</div>
                <div className="text-gray-600">one field, single visit</div>
                <div className="mt-3 inline-flex items-center gap-2 text-sm text-[#43B02A] font-semibold bg-[#43B02A]/10 px-4 py-2 rounded-full">
                  <CheckCircle className="w-4 h-4" />
                  For a one-off need
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {[
                  "1 on-site assessment",
                  "GMAX, shear factor, infill depth, and visual condition",
                  "Digital photo documentation",
                  "Independent written report",
                  "Maintenance recommendations",
                  "No ongoing software access"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${index === 5 ? 'bg-gray-200' : 'bg-[#43B02A]'}`}>
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className={`${index === 5 ? 'text-gray-500' : 'text-gray-700'}`}>{feature}</span>
                  </div>
                ))}
              </div>

              <Link href="/schedule-assessment" className="w-full">
                <button
                  className="w-full text-white py-4 rounded-lg font-bold transition-all shadow-md hover:shadow-lg"
                  style={{ background: '#1E88E5' }}
                >
                  Schedule Assessment
                </button>
              </Link>
            </motion.div>

            {/* Premium Monitoring Package */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 rounded-2xl shadow-2xl border-2 text-white relative bg-gradient-to-br from-[#0D1B2A] to-[#1a2e42]"
              style={{ borderColor: '#1E88E5' }}
            >
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-[#1E88E5] text-white px-5 py-2 rounded-full text-sm font-bold shadow-lg">
                  Best Value
                </span>
              </div>

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">Annual Monitoring Agreement</h3>
                <div className="text-4xl font-bold mb-2">$2,500</div>
                <div className="text-gray-300">per field, per year for multi-field agreements</div>
                <div className="mt-3 inline-flex items-center gap-2 text-sm text-[#43B02A] font-semibold bg-[#43B02A]/20 px-4 py-2 rounded-full">
                  <CheckCircle className="w-4 h-4" />
                  2 visits a year • Discounts for more fields and longer terms
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {[
                  "2 on-site assessments per year",
                  "GMAX, shear factor, infill depth, and visual condition",
                  "Digital photo documentation",
                  "Professional written reports",
                  "Full software dashboard access",
                  "Comprehensive field audit & baseline",
                  "Historical data migration",
                  "Staff training on platform",
                  "Custom maintenance calendar",
                  "Insurance documentation package",
                  "Priority customer support",
                  "Mobile app access"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 rounded-full bg-[#43B02A] flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-white">{feature}</span>
                  </div>
                ))}
              </div>

              <Link href="/schedule-assessment" className="w-full">
                <button className="w-full bg-[#1E88E5] py-4 rounded-lg font-bold hover:bg-[#1976D2] transition-all shadow-lg text-white">
                  Start an Agreement
                </button>
              </Link>
            </motion.div>
          </div>

          {/* Agreement vs. one-time comparison */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-12 bg-white p-8 rounded-2xl shadow-lg border border-gray-200 text-center max-w-4xl mx-auto"
          >
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Why Agreements Beat One-Time Tests</h3>
              <p className="text-gray-600">A single test tells you where a field is today. Repeat testing tells you where it is heading.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="text-center p-6 bg-gradient-to-br from-[#43B02A]/5 to-[#43B02A]/10 rounded-xl border border-[#43B02A]/20">
                <div className="w-16 h-16 bg-[#43B02A] rounded-full flex items-center justify-center mx-auto mb-3 shadow-md">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-bold text-[#0D1B2A] mb-2">Lower Cost</h4>
                <p className="text-sm text-gray-600">Multi-field agreements cover two assessments a year for $1,000 less per field than a one-time test</p>
                <p className="text-xs text-[#43B02A] font-bold mt-2">Discounts based on number of fields</p>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-[#1E88E5]/5 to-[#1E88E5]/10 rounded-xl border border-[#1E88E5]/20">
                <div className="w-16 h-16 bg-[#1E88E5] rounded-full flex items-center justify-center mx-auto mb-3 shadow-md">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-bold text-[#0D1B2A] mb-2">A Year-Over-Year Record</h4>
                <p className="text-sm text-gray-600">Every visit adds to a documented history of how each field is wearing</p>
                <p className="text-xs text-[#1E88E5] font-bold mt-2">Discounts based on length of agreement</p>
              </div>
            </div>

            <div className="mb-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200">
              <h4 className="font-bold text-[#0D1B2A] mb-4">What goes into your proposal?</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-700">
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 rounded-full bg-[#43B02A] flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-3 h-3 text-white" />
                  </div>
                  <span className="font-medium">Number of fields</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 rounded-full bg-[#43B02A] flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-3 h-3 text-white" />
                  </div>
                  <span className="font-medium">Length of agreement</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 rounded-full bg-[#43B02A] flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-3 h-3 text-white" />
                  </div>
                  <span className="font-medium">Preferred test dates</span>
                </div>
              </div>
            </div>

            <Link href="/schedule-assessment">
              <button className="bg-[#1E88E5] text-white px-10 py-4 rounded-lg font-bold hover:bg-[#1976D2] transition-all shadow-md hover:shadow-lg">
                Get Your Free Custom Quote
              </button>
            </Link>
            <p className="mt-4 text-sm text-gray-600 text-center">No obligation • Typically respond within 24 hours</p>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white" id="reports">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                What Every Report Includes
              </h2>
              <p className="text-xl text-gray-600">
                Independent results your administrators can act on
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div className="space-y-8">
              {reportContents.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white border border-gray-200 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow flex items-start space-x-4"
                >
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-[#43B02A]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-gray-700 text-base leading-relaxed">{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Professional Report Interface Screenshot */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gray-50 p-6 rounded-2xl"
            >
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Professional Reporting Interface</h3>
                <p className="text-gray-600">Generate comprehensive reports that administrators trust</p>
              </div>

              <div className="bg-white rounded-lg border-2 border-gray-200 p-4 shadow-lg">
                {/* Report Header */}
                <div className="border-b border-gray-200 pb-4 mb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: '#43B02A' }}>
                        <FileText className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Field Assessment Report</h4>
                        <p className="text-sm text-gray-600">Lincoln High School - Q1 2025</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium" style={{ color: '#43B02A' }}>Report Ready</div>
                      <div className="text-xs text-gray-500">Generated: Jan 28, 2025</div>
                    </div>
                  </div>
                </div>

                {/* Report Sections */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-[#43B02A]" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 text-sm">Executive Summary</div>
                      <div className="text-xs text-gray-600">Overall field health assessment</div>
                    </div>
                    <div className="text-xs text-[#43B02A] font-medium">Complete</div>
                  </div>

                  <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                    <BarChart3 className="w-5 h-5 text-blue-600" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 text-sm">Performance Analytics</div>
                      <div className="text-xs text-gray-600">GMAX, shear, infill depth trends</div>
                    </div>
                    <div className="text-xs text-blue-600 font-medium">Complete</div>
                  </div>

                  <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                    <Calendar className="w-5 h-5 text-yellow-600" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 text-sm">Maintenance Schedule</div>
                      <div className="text-xs text-gray-600">Recommended actions & timeline</div>
                    </div>
                    <div className="text-xs text-yellow-600 font-medium">Action Required</div>
                  </div>

                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <DollarSign className="w-5 h-5 text-gray-600" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 text-sm">Budget Planning</div>
                      <div className="text-xs text-gray-600">Cost projections & ROI analysis</div>
                    </div>
                    <div className="text-xs text-gray-600 font-medium">Complete</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3 pt-4 border-t border-gray-200 mt-4">
                  <button
                    className="flex-1 text-white py-2 px-4 rounded-lg text-sm font-medium transition-opacity hover:opacity-90"
                    style={{ background: '#43B02A' }}
                  >
                    Download PDF
                  </button>
                  <button className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                    Share Report
                  </button>
                </div>
              </div>

              <div className="mt-4 text-center">
                <p className="text-sm text-gray-600">
                  Professional reports that administrators understand and trust
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Common questions
              </h2>
              <p className="text-xl text-gray-600">
                Straight answers about testing turf fields
              </p>
            </motion.div>
          </div>

          <div className="space-y-8">
            {HOME_FAQS.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">{faq.q}</h3>
                <p className="text-gray-700 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Ready to Protect Your Athletes & Field Investment?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Tell us how many turf fields you have. We’ll send a price within one business day.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Link href="/schedule-assessment">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors flex items-center space-x-2"
                  style={{ color: '#43B02A' }}
                >
                  <Calendar className="w-5 h-5" />
                  <span>Get a quote</span>
                </motion.button>
              </Link>

              <div className="flex justify-center">
                <a href="mailto:andrew@fieldhealthsystems.com" className="flex items-center space-x-2 hover:text-green-200 transition-colors text-white">
                  <Mail className="w-5 h-5" />
                  <span className="text-base font-medium">andrew@fieldhealthsystems.com</span>
                </a>
              </div>
            </div>

            <div className="flex items-center justify-center space-x-8 text-sm opacity-80">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4" />
                <span>No obligation</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4" />
                <span>Published pricing</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4" />
                <span>Tested by the founder</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  )
}
