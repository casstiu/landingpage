'use client'

import { useState, useEffect } from 'react'
import {
  Sparkles,
  MapPinned,
  BookOpen,
  Wallet,
  Route,
  Camera,
} from 'lucide-react'

const features = [
  {
    icon: Sparkles,
    title: 'Personalized Recommendations',
    description:
      'AI-powered suggestions based on your flavor preferences.',
    color: 'from-primary to-secondary',
  },
  {
    icon: MapPinned,
    title: 'Curated Food Trails',
    description:
      'Explore pre-designed food crawls in popular areas like Binondo and Maginhawa.',
    color: 'from-secondary to-primary',
  },
  {
    icon: BookOpen,
    title: 'Food Diary & Memories',
    description:
      'Log your food trips, upload photos, and keep track of your culinary experiences.',
    color: 'from-primary to-secondary',
  },
  {
    icon: Wallet,
    title: 'Budget-Friendly Planning',
    description:
      'Plan your food crawl based on your budget — from street food to mid-range dining.',
    color: 'from-secondary to-primary',
  },
  {
    icon: Route,
    title: 'Structured Food Crawl Routes',
    description:
      'Follow structured routes to make your food trip smooth and organized.',
    color: 'from-primary to-secondary',
  },
  {
    icon: Camera,
    title: 'Photo-Based Entries',
    description:
      'Attach photos to your diary entries to document your food journey visually.',
    color: 'from-secondary to-primary',
  },
]

export function Features() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [visibleCards, setVisibleCards] = useState<number[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-card') || '0')
            setVisibleCards((prev) => [...new Set([...prev, index])])
          }
        })
      },
      { threshold: 0.15 }
    )

    const cards = document.querySelectorAll('[data-card]')
    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="features" className="py-16 md:py-24 bg-neutral-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Packed with Amazing Features
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto text-balance">
            Everything you need to plan the perfect food crawl experience
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            const isVisible = visibleCards.includes(index)

            return (
              <div
                key={index}
                data-card={index}
                className={`group relative p-6 md:p-8 bg-card rounded-2xl border border-neutral-200 transition-all duration-500 cursor-pointer hover:shadow-lg hover:-translate-y-2 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-300 bg-gradient-to-br ${feature.color}`}
                ></div>

                {/* Icon Container */}
                <div className="relative mb-4">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300">
                    <Icon
                      size={28}
                      className="text-primary group-hover:scale-110 transition-transform"
                    />
                  </div>
                </div>

                {/* Content */}
                <h3 className="relative text-xl md:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="relative text-neutral-600 leading-relaxed group-hover:text-neutral-700 transition-colors">
                  {feature.description}
                </p>

                {/* Hover Indicator
                <div className="relative mt-4 pt-4 border-t border-neutral-200/50 group-hover:border-primary/20 transition-colors">
                  <div className="text-primary text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more →
                  </div>
                </div> */}
              </div>
            )
          })}
        </div>

        {/* Feature Highlight
        <div className="mt-16 md:mt-24 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl border border-primary/20 p-8 md:p-12 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-2xl md:text-3xl font-bold text-primary mb-2">
                500+
              </h4>
              <p className="text-neutral-600">Restaurants & Cafes Mapped</p>
            </div>
            <div>
              <h4 className="text-2xl md:text-3xl font-bold text-primary mb-2">
                12
              </h4>
              <p className="text-neutral-600">Curated Food Trails</p>
            </div>
            <div>
              <h4 className="text-2xl md:text-3xl font-bold text-primary mb-2">
                98%
              </h4>
              <p className="text-neutral-600">User Satisfaction Rate</p>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  )
}
