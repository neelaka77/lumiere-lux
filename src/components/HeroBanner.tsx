import Image from "next/image";
import Link from "next/link";

export default function HeroBanner() {
  return (
    <div className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero_wedding.png"
          alt="Luxury Wedding Reception"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto flex flex-col items-center">
        <span className="text-[var(--color-primary)] uppercase tracking-[0.3em] text-sm md:text-base font-semibold mb-6 block drop-shadow-md">
          A Curated Experience
        </span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl text-white mb-8 font-serif leading-tight drop-shadow-lg">
          Crafting Your <br/> <span className="italic">Perfect Legacy</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl font-light drop-shadow">
          Discover and book the world's finest wedding vendors. Elevate your celebration with unparalleled luxury and style.
        </p>
        
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
          <Link 
            href="/vendors" 
            className="bg-[var(--color-primary)] text-white px-8 py-4 rounded-sm hover:bg-yellow-600 transition-all duration-300 uppercase text-sm tracking-widest font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Find Vendors
          </Link>
          <Link 
            href="/register" 
            className="bg-transparent border border-white text-white px-8 py-4 rounded-sm hover:bg-white hover:text-[var(--foreground)] transition-all duration-300 uppercase text-sm tracking-widest font-semibold"
          >
            Start Planning
          </Link>
        </div>
      </div>
    </div>
  );
}
