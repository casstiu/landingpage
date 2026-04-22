'use client'

import Link from 'next/link'
import { Heart } from 'lucide-react'
import Image from "next/image"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const links = [
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Features', href: '#features' },
    { name: 'Download', href: '#download' },
  ]

  return (
    <footer className="bg-foreground text-background py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12 pb-12 border-b border-background/10">

          {/* Brand Column */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-10 h-10 relative">
                <Image
                  src="/icon.png"
                  alt="Kusina Quest Logo"
                  fill
                  className="object-contain rounded-lg group-hover:scale-110 transition-transform"
                />
              </div>
              <span className="text-lg font-bold">Kusina Quest</span>
            </Link>

            <p className="text-background/70 text-sm leading-relaxed max-w-sm">
              Your personal guide to discovering the best food crawls in Binondo and Maginhawa.
            </p>
          </div>

          {/* Simple Links */}
          <div>
            <h3 className="font-semibold text-base mb-4">Explore</h3>
            <ul className="space-y-2">
              {links.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-background/70 hover:text-primary transition-colors text-sm"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/60 text-sm">
            © {currentYear} Kusina Quest. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-background/60 text-sm">
            <span>Made with</span>
            <Heart size={16} className="text-primary fill-primary animate-pulse" />
            <span>in Metro Manila</span>
          </div>
        </div>

      </div>
    </footer>
  )
}