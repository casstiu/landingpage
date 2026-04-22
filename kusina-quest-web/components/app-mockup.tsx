import Image from 'next/image'

export function AppMockup() {
  return (
    <div className="relative w-full h-96 md:h-full max-w-sm mx-auto flex items-center justify-center">
      <Image
        src="/eating-animation.gif"
        alt="Kusina Quest App Mockup - Food Crawl Map Interface"
        width={400}
        height={600}
        priority
        className="w-full h-auto object-contain drop-shadow-2xl rounded-3xl"
      />
    </div>
  )
}
