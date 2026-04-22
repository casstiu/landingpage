import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { HowItWorks } from '@/components/how-it-works'
import { Features } from '@/components/features'
import { Download } from '@/components/download'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="w-full overflow-hidden bg-background">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Features />
      <Download />
      <Footer />
    </main>
  )
}
