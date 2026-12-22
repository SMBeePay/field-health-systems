'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react'
import { MarketingNav } from '@/components/layout/marketing-nav'

const blogPosts = [
  {
    slug: 'artificial-turf-maintenance-guide',
    title: 'Artificial Turf Maintenance: A Practical Guide for Athletic Directors',
    description: 'Your turf field represents a significant capital investment. Here is what proper maintenance looks like, what to watch for, and how regular testing keeps you ahead of problems.',
    publishedAt: '2026-05-22',
    author: 'Andrew Neal',
    category: 'Maintenance',
    tags: ['Maintenance', 'Athletic Directors', 'Field Management'],
    featured: true,
    readTime: '7 min read'
  },
  {
    slug: 'artificial-turf-problems',
    title: 'Artificial Turf Problems: How to Spot Field Issues Before They Become Injuries',
    description: 'Many synthetic turf field problems are invisible to the naked eye. Here is what to watch for, what the warning signs actually mean, and when to call for professional testing.',
    publishedAt: '2026-05-22',
    author: 'Andrew Neal',
    category: 'Field Safety',
    tags: ['Field Safety', 'Injury Prevention', 'GMAX Testing'],
    featured: false,
    readTime: '6 min read'
  },
  {
    slug: 'what-is-gmax-testing',
    title: 'What is GMAX Testing? A Plain-English Explanation for Athletic Directors',
    description: 'GMAX is the most important safety measurement for any synthetic turf field. Here is what it actually measures, what the numbers mean, and why testing matters.',
    publishedAt: '2026-05-22',
    author: 'Andrew Neal',
    category: 'GMAX Testing',
    tags: ['GMAX Testing', 'ASTM F1936', 'Field Safety'],
    featured: false,
    readTime: '5 min read'
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen" style={{ background: '#F7FAFC' }}>
      <MarketingNav activePath="/blog" />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Field Safety & Compliance Blog
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Expert insights on athletic field testing, maintenance, and safety compliance
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-wrap gap-3">
          <button
            className="px-4 py-2 text-white rounded-full font-medium transition-colors"
            style={{ background: '#4CAF50' }}
          >
            All Posts
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-full font-medium hover:bg-gray-100 transition-colors border border-gray-200">
            GMAX Testing
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-full font-medium hover:bg-gray-100 transition-colors border border-gray-200">
            Field Safety
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-full font-medium hover:bg-gray-100 transition-colors border border-gray-200">
            Compliance
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-full font-medium hover:bg-gray-100 transition-colors border border-gray-200">
            Maintenance
          </button>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-100"
            >
              <div className="p-6">
                {/* Category Badge */}
                <div className="flex items-center space-x-2 mb-3">
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                    {post.category}
                  </span>
                  {post.featured && (
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">
                      Featured
                    </span>
                  )}
                </div>

                {/* Title */}
                <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {post.title}
                </h2>

                {/* Description */}
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.description}
                </p>

                {/* Meta Info */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag) => (
                    <span key={tag} className="inline-flex items-center space-x-1 text-xs text-gray-600">
                      <Tag className="w-3 h-3" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>

                {/* Read More Link */}
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center space-x-2 font-medium"
                  style={{ color: '#4CAF50' }}
                >
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

    </div>
  )
}
