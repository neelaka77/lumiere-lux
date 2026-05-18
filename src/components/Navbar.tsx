import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-semibold tracking-wide text-[var(--color-primary)] font-serif">
              LUMIERE
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-[var(--color-primary)] transition-colors duration-200 uppercase text-sm tracking-wider">
              Home
            </Link>
            <Link href="/vendors" className="text-gray-700 hover:text-[var(--color-primary)] transition-colors duration-200 uppercase text-sm tracking-wider">
              Vendors
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/login" className="text-gray-700 hover:text-[var(--color-primary)] transition-colors duration-200 uppercase text-sm tracking-wider">
              Login
            </Link>
            <Link href="/register" className="bg-[var(--color-primary)] text-white px-6 py-2 rounded hover:bg-yellow-600 transition-colors duration-200 uppercase text-sm tracking-wider shadow-md">
              Register
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button className="text-gray-700 hover:text-[var(--color-primary)] focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
