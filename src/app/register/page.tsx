import Link from "next/link";
import Image from "next/image";

export default function Register() {
  return (
    <div className="min-h-screen flex flex-row-reverse">
      {/* Right Image Section */}
      <div className="hidden lg:flex w-1/2 relative bg-black">
        <Image
          src="/hero_wedding.png"
          alt="Register"
          fill
          className="object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-12 right-12 text-white max-w-md text-right">
          <h2 className="text-4xl font-serif mb-4">Begin Your Journey</h2>
          <p className="text-lg font-light text-gray-200">Join Lumiere and discover the finest professionals for your special day.</p>
        </div>
      </div>

      {/* Left Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-[var(--color-surface)]">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-serif text-gray-900 mb-2">Create Account</h1>
            <p className="text-gray-500">Join our luxury wedding marketplace</p>
          </div>

          <form className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)] transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input 
                type="email" 
                className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)] transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input 
                type="password" 
                className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)] transition-colors"
              />
            </div>
            
            <div className="flex items-start mt-4">
              <input type="checkbox" className="mt-1 form-checkbox text-[var(--color-primary)] focus:ring-[var(--color-primary)] h-4 w-4 rounded-sm border-gray-300" />
              <span className="ml-2 text-sm text-gray-600">
                I agree to the <Link href="#" className="text-[var(--color-primary)] hover:underline">Terms of Service</Link> and <Link href="#" className="text-[var(--color-primary)] hover:underline">Privacy Policy</Link>.
              </span>
            </div>

            <button 
              type="button" 
              className="w-full bg-[var(--color-primary)] text-white py-3 rounded-sm hover:bg-yellow-600 transition-colors uppercase text-sm tracking-widest font-semibold mt-6 shadow-md"
            >
              Create Account
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Already have an account? <Link href="/login" className="text-gray-900 font-semibold hover:underline">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
