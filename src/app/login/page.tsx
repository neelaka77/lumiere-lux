import Link from "next/link";
import Image from "next/image";

export default function Login() {
  return (
    <div className="min-h-screen flex">
      {/* Left Image Section */}
      <div className="hidden lg:flex w-1/2 relative bg-black">
        <Image
          src="/ven_1.png"
          alt="Login"
          fill
          className="object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-12 left-12 text-white max-w-md">
          <h2 className="text-4xl font-serif mb-4">Welcome Back</h2>
          <p className="text-lg font-light text-gray-200">Continue planning your unforgettable celebration with our premium vendors.</p>
        </div>
      </div>

      {/* Right Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-[var(--color-surface)]">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-serif text-gray-900 mb-2">Sign In</h1>
            <p className="text-gray-500">Access your Lumiere account</p>
          </div>

          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input 
                type="email" 
                className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)] transition-colors"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <Link href="#" className="text-xs text-[var(--color-primary)] hover:underline">Forgot password?</Link>
              </div>
              <input 
                type="password" 
                className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)] transition-colors"
                placeholder="••••••••"
              />
            </div>

            <button 
              type="button" 
              className="w-full bg-[var(--foreground)] text-white py-3 rounded-sm hover:bg-gray-800 transition-colors uppercase text-sm tracking-widest font-semibold mt-8"
            >
              Sign In
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account? <Link href="/register" className="text-[var(--color-primary)] font-semibold hover:underline">Create one</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
