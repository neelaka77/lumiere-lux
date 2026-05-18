import Image from "next/image";
import Link from "next/link";

export default function VendorDetails({ params }: { params: { id: string } }) {
  // Mock vendor details
  const vendor = {
    name: "Ethereal Captures",
    category: "Photography",
    location: "New York, NY",
    image: "/ven_1.png",
    rating: 4.9,
    reviews: 128,
    price: "$$$",
    about: "We specialize in capturing the raw, authentic emotions of your wedding day with a fine art editorial approach. With over a decade of experience across the globe, we ensure your memories are preserved beautifully for generations to come.",
    services: ["Engagement Sessions", "Full Day Coverage", "Second Shooter", "High-Res Digital Files", "Fine Art Albums"]
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Image */}
      <div className="w-full h-[50vh] relative">
        <Image
          src={vendor.image}
          alt={vendor.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10 pb-24">
        <div className="bg-white rounded-sm shadow-xl border border-gray-100 p-8 md:p-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 border-b border-gray-100 pb-8">
            <div>
              <p className="text-[var(--color-primary)] uppercase tracking-widest text-sm font-semibold mb-2">{vendor.category}</p>
              <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">{vendor.name}</h1>
              <div className="flex items-center text-gray-500 space-x-4">
                <span className="flex items-center">
                  <svg className="w-5 h-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {vendor.location}
                </span>
                <span className="flex items-center text-[var(--color-primary)]">
                  ★ {vendor.rating} ({vendor.reviews} reviews)
                </span>
                <span>{vendor.price}</span>
              </div>
            </div>
            
            <div className="mt-6 md:mt-0 flex space-x-4">
              <button className="bg-[var(--color-primary)] text-white px-8 py-3 rounded-sm hover:bg-yellow-600 transition-colors uppercase text-sm tracking-widest font-semibold shadow-md">
                Request Quote
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-serif text-gray-900 mb-4">About</h3>
              <p className="text-gray-600 leading-relaxed mb-8">{vendor.about}</p>
              
              <h3 className="text-2xl font-serif text-gray-900 mb-4">Services Offered</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {vendor.services.map((service, idx) => (
                  <li key={idx} className="flex items-center text-gray-600">
                    <svg className="w-5 h-5 text-[var(--color-primary)] mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {service}
                  </li>
                ))}
              </ul>
              
              <h3 className="text-2xl font-serif text-gray-900 mb-4">Gallery</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square relative rounded-sm overflow-hidden">
                  <Image src="/ven_1.png" alt="Gallery" fill className="object-cover" />
                </div>
                <div className="aspect-square relative rounded-sm overflow-hidden">
                  <Image src="/cat_photo.png" alt="Gallery" fill className="object-cover" />
                </div>
              </div>
            </div>
            
            <div>
              <div className="bg-[var(--color-secondary)] p-6 rounded-sm">
                <h4 className="font-serif text-xl mb-4 text-gray-900">Contact Vendor</h4>
                <form className="space-y-4">
                  <input type="text" placeholder="Your Name" className="w-full px-4 py-2 border border-gray-200 rounded-sm outline-none focus:border-[var(--color-primary)]" />
                  <input type="email" placeholder="Email Address" className="w-full px-4 py-2 border border-gray-200 rounded-sm outline-none focus:border-[var(--color-primary)]" />
                  <input type="text" placeholder="Wedding Date" className="w-full px-4 py-2 border border-gray-200 rounded-sm outline-none focus:border-[var(--color-primary)]" />
                  <textarea placeholder="Message" rows={4} className="w-full px-4 py-2 border border-gray-200 rounded-sm outline-none focus:border-[var(--color-primary)] resize-none"></textarea>
                  <button type="button" className="w-full bg-[var(--foreground)] text-white px-4 py-3 hover:bg-gray-800 transition-colors uppercase text-sm tracking-widest font-semibold rounded-sm">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
