'use client'

import { useState, useEffect } from 'react'
import { User, MapPin, Compass } from 'lucide-react'

const steps = [
  {
    icon: User,
    title: 'Set Your Taste Profile',
    description:
      'Tell us your food preferences.',
  },
  {
    icon: MapPin,
    title: 'Discover Curated Trails',
    description:
      'Explore personalized food crawls through Binondo and Maginhawa.',
  },
  {
    icon: Compass,
    title: 'Navigate & Explore',
    description:
      'Use our map-based navigation to find restaurants, check budgets, and save your favorite spots.',
  },
]

export function HowItWorks() {
  const [visibleSteps, setVisibleSteps] = useState<number[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0')
            setVisibleSteps((prev) => [...new Set([...prev, index])])
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = document.querySelectorAll('[data-index]')
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            How Kusina Quest Works
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto text-balance">
            Simple steps to start your perfect food adventure in Metro Manila
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            const isVisible = visibleSteps.includes(index)

            return (
              <div
                key={index}
                data-index={index}
                className={`relative p-6 md:p-8 bg-card border border-neutral-200 rounded-2xl transition-all duration-500 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
              >
                {/* Step Number Background */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg">
                  {index + 1}
                </div>

                {/* Icon */}
                <div className="mb-4 mt-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors">
                    <Icon size={32} className="text-primary" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {step.description}
                </p>

                {/* Connector Line (hidden on mobile) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-24 -right-8 w-16 h-1 bg-gradient-to-r from-primary to-transparent opacity-30"></div>
                )}
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 md:mt-20 animate-fade-in">
          <p className="text-neutral-600 mb-6">
            Ready to start your culinary adventure?
          </p>
          <button className="btn-primary inline-flex items-center gap-2">
            Get Started Now
          </button>
        </div>
      </div>
    </section>
  )
}
