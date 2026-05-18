import HeroBanner from "@/components/HeroBanner";
import CategoryCard from "@/components/CategoryCard";
import VendorCard from "@/components/VendorCard";

export default function Home() {
  const categories = [
    { title: "Photography", image: "/cat_photo.png", href: "/vendors?category=Photography" },
    { title: "Venues", image: "/cat_venue.png", href: "/vendors?category=Venues" },
    { title: "Catering", image: "/cat_food.png", href: "/vendors?category=Catering" },
  ];

  const featuredVendors = [
    {
      id: "1",
      name: "Ethereal Captures",
      category: "Photography",
      location: "New York, NY",
      image: "/ven_1.png",
      rating: 4.9,
    },
    {
      id: "2",
      name: "The Sugar Atelier",
      category: "Cakes",
      location: "Paris, France",
      image: "/ven_2.png",
      rating: 5.0,
    },
    {
      id: "3",
      name: "Château de Lumière",
      category: "Venues",
      location: "Bordeaux, France",
      image: "/cat_venue.png",
      rating: 4.8,
    },
  ];

  return (
    <div>
      <HeroBanner />

      {/* Categories Section */}
      <section className="py-24 bg-[var(--color-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4">Discover by Category</h2>
            <div className="w-16 h-1 bg-[var(--color-primary)] mx-auto mb-6"></div>
            <p className="text-gray-500 max-w-2xl mx-auto">Explore our curated selection of premium vendors tailored for your extraordinary celebration.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((cat, idx) => (
              <CategoryCard key={idx} {...cat} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Vendors Section */}
      <section className="py-24 bg-[var(--color-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4">Featured Vendors</h2>
              <div className="w-16 h-1 bg-[var(--color-primary)] mb-6"></div>
              <p className="text-gray-600">Hand-selected professionals for an unforgettable day.</p>
            </div>
            <a href="/vendors" className="hidden md:inline-block text-[var(--color-primary)] hover:text-yellow-700 font-semibold uppercase tracking-wider text-sm">
              View All Vendors &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredVendors.map((vendor) => (
              <VendorCard key={vendor.id} {...vendor} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[var(--foreground)] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <svg className="w-12 h-12 mx-auto text-[var(--color-primary)] mb-8 opacity-50" fill="currentColor" viewBox="0 0 32 32">
            <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.896 3.456-8.352 9.12-8.352 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
          </svg>
          <p className="text-2xl md:text-3xl font-serif italic font-light leading-relaxed mb-8">
            "Lumiere brought our vision to life. The vendors we found were not only exceptionally talented but also a joy to work with. Our day was truly flawless."
          </p>
          <div className="flex items-center justify-center space-x-4">
            <div className="w-12 h-12 bg-gray-500 rounded-full overflow-hidden">
               <img src="/ven_1.png" alt="Couple" className="w-full h-full object-cover" />
            </div>
            <div className="text-left">
              <h4 className="font-semibold uppercase tracking-wider text-sm">Eleanor & James</h4>
              <span className="text-gray-400 text-xs">Lake Como, Italy</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
