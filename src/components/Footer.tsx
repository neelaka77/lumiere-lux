import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--foreground)] text-[var(--color-secondary)] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="text-3xl font-serif text-[var(--color-primary)] mb-6 inline-block">
              LUMIERE
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Curating unforgettable moments through our luxury wedding planning marketplace. Connecting you with premium vendors to craft your perfect day.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-serif mb-6 text-white">Explore</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-sm text-gray-400 hover:text-[var(--color-primary)] transition-colors">Home</Link></li>
              <li><Link href="/vendors" className="text-sm text-gray-400 hover:text-[var(--color-primary)] transition-colors">Find Vendors</Link></li>
              <li><Link href="#" className="text-sm text-gray-400 hover:text-[var(--color-primary)] transition-colors">Real Weddings</Link></li>
              <li><Link href="#" className="text-sm text-gray-400 hover:text-[var(--color-primary)] transition-colors">Journal</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-serif mb-6 text-white">Categories</h4>
            <ul className="space-y-4">
              <li><Link href="/vendors?category=Venues" className="text-sm text-gray-400 hover:text-[var(--color-primary)] transition-colors">Venues</Link></li>
              <li><Link href="/vendors?category=Photography" className="text-sm text-gray-400 hover:text-[var(--color-primary)] transition-colors">Photography</Link></li>
              <li><Link href="/vendors?category=Catering" className="text-sm text-gray-400 hover:text-[var(--color-primary)] transition-colors">Catering</Link></li>
              <li><Link href="/vendors?category=Florists" className="text-sm text-gray-400 hover:text-[var(--color-primary)] transition-colors">Florists</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-serif mb-6 text-white">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-4">Subscribe for inspiration and exclusive vendor offers.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-gray-800 text-white px-4 py-2 w-full focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] rounded-l-md"
              />
              <button 
                type="submit" 
                className="bg-[var(--color-primary)] text-white px-4 py-2 hover:bg-yellow-600 transition-colors rounded-r-md uppercase text-xs tracking-wider font-semibold"
              >
                Join
              </button>
            </form>
          </div>
          
        </div>
        
        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Lumiere Weddings. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="text-gray-500 hover:text-white transition-colors">Instagram</Link>
            <Link href="#" className="text-gray-500 hover:text-white transition-colors">Pinterest</Link>
            <Link href="#" className="text-gray-500 hover:text-white transition-colors">Facebook</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
