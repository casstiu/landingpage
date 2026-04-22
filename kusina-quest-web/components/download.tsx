'use client'

import { Download as DownloadIcon, Smartphone, Shield, Zap } from 'lucide-react'
export function Download() {
    return (
    <section id="download" className="py-16 md:py-24 bg-neutral-light">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main CTA Container */}
        <div className="relative">
          {/* Background decorations */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-3xl blur-3xl"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10"></div>

          <div className="relative bg-card border border-primary/20 rounded-3xl p-8 md:p-16 text-center space-y-8 animate-fade-in">
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-primary/10 rounded-2xl">
              <DownloadIcon size={40} className="text-primary md:w-12 md:h-12" />
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-balance">
                Ready to Discover Your Next Favorite Meal?
              </h2>
              <p className="text-lg md:text-xl text-neutral-600 max-w-2xl mx-auto text-balance">
                Download Kusina Quest and start exploring personalized food crawls in Metro Manila today.
              </p>
            </div>

            {/* Download Button */}
            <div className="space-y-6">
              <button className="btn-primary w-full inline-flex items-center justify-center gap-3 text-base md:text-lg px-8 py-4 md:py-6 rounded-xl group hover:shadow-lg hover:shadow-primary/30">
                <Smartphone size={24} className="group-hover:scale-110 transition-transform" />
                <span>Download Kusina Quest APK</span>
                <DownloadIcon size={20} className="group-hover:translate-y-1 transition-transform" />
              </button>

              {/* Additional Info */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="flex flex-col items-center gap-2">
                  <Shield size={20} className="text-primary" />
                  <span className="text-xs md:text-sm text-neutral-600">100% Safe</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Zap size={20} className="text-primary" />
                  <span className="text-xs md:text-sm text-neutral-600">Fast Download</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Smartphone size={20} className="text-primary" />
                  <span className="text-xs md:text-sm text-neutral-600">Android Only</span>
                </div>
              </div>
            </div>

            {/* Requirements */}
            <div className="pt-8 border-t border-neutral-200 space-y-4">
              <h3 className="text-sm font-semibold text-neutral-600 uppercase tracking-wide">
                Requirements
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm text-neutral-600">
                <div>
                  <p className="font-medium text-foreground mb-1">OS Version</p>
                  <p>Android 8.0+</p>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">Storage</p>
                  <p>50MB</p>
                </div>
              </div>
            </div>

            {/* Testimonial */}
            <div className="pt-8 border-t border-neutral-200 space-y-4">
              <div className="flex justify-center gap-1">
                {'★★★★★'.split('').map((star, i) => (
                  <span key={i} className="text-primary text-xl">
                    {star}
                  </span>
                ))}
              </div>
              <blockquote className="italic text-neutral-600">
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
              </blockquote>
              <p className="text-sm font-semibold text-foreground">
                — Josef Jacinto, Food Blogger
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
