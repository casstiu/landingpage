'use client'

import { ArrowRight } from 'lucide-react'
import Image from "next/image"

export function Hero() {
  return (
    <section className="min-h-screen pt-24 pb-12 md:pt-32 md:pb-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 md:space-y-8 animate-fade-in">
            <div className="space-y-3 md:space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground text-balance leading-tight">
                Discover Metro Manila, One <span className="text-primary">Bite</span> at a Time
              </h1>
              <p className="text-lg md:text-xl text-neutral-700 leading-relaxed text-balance">
                Kusina Quest helps you build personalized food crawls based on your taste, budget, and cravings. Explore the best culinary experiences in Metro Manila.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="btn-primary flex items-center justify-center gap-2 group text-base md:text-lg px-6 md:px-8 py-3 md:py-4 rounded-lg">
                Download APK
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <button className="btn-secondary flex items-center justify-center text-base md:text-lg px-6 md:px-8 py-3 md:py-4 rounded-lg">
                Explore the App
              </button>
            </div>
          </div>

          {/* Right Visual - App Mockup */}
          <div className="relative flex justify-center">
          <div className="relative w-full max-w-sm flex justify-center">
            
          {/* FOOD BOWL IMAGE */}
            <div className="relative w-96 h-96 animate-spin-slow">
              <Image
                src="/food-bowl.png"
                alt="Food Bowl"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-contain"
              />
            </div>

            {/* Decorative background elements */}
            <div className="absolute top-10 -right-10 w-32 h-32 bg-secondary/20 rounded-full blur-3xl animate-pulse-subtle"></div>
            <div className="absolute bottom-20 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl animate-pulse-subtle"></div>

          </div>
        </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-12 md:mt-20 animate-float">
          <div className="text-center text-neutral-600">
            <p className="text-sm mb-2">Scroll to explore</p>
            <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
              <div className="w-1 h-2 bg-primary rounded-full mt-2 animate-bounce"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
