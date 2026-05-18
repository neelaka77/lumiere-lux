import VendorCard from "@/components/VendorCard";

export default function VendorsPage() {
  // Mock data for vendors
  const vendors = [
    { id: "1", name: "Ethereal Captures", category: "Photography", location: "New York, NY", image: "/ven_1.png", rating: 4.9 },
    { id: "2", name: "The Sugar Atelier", category: "Cakes", location: "Paris, France", image: "/ven_2.png", rating: 5.0 },
    { id: "3", name: "Château de Lumière", category: "Venues", location: "Bordeaux, France", image: "/cat_venue.png", rating: 4.8 },
    { id: "4", name: "Lumiere Lens", category: "Photography", location: "London, UK", image: "/cat_photo.png", rating: 4.7 },
    { id: "5", name: "Gourmet Elegance", category: "Catering", location: "Rome, Italy", image: "/cat_food.png", rating: 4.9 },
    { id: "6", name: "Grand Plaza", category: "Venues", location: "New York, NY", image: "/hero_wedding.png", rating: 4.6 },
  ];

  return (
    <div className="bg-[var(--color-surface)] min-h-screen pb-24">
      {/* Header */}
      <div className="bg-[var(--color-secondary)] py-16 md:py-24 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">Discover Vendors</h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Find the perfect professionals to bring your dream wedding to life.
          </p>
          
          {/* Search Bar */}
          <div className="mt-10 max-w-3xl mx-auto flex flex-col md:flex-row shadow-lg rounded-sm overflow-hidden border border-gray-100">
            <input 
              type="text" 
              placeholder="Search by name or category..." 
              className="flex-grow px-6 py-4 outline-none text-gray-700 bg-white"
            />
            <div className="h-px w-full md:w-px md:h-auto bg-gray-200"></div>
            <input 
              type="text" 
              placeholder="Location" 
              className="px-6 py-4 outline-none text-gray-700 md:w-1/3 bg-white"
            />
            <button className="bg-[var(--color-primary)] text-white px-8 py-4 font-semibold uppercase tracking-wider text-sm hover:bg-yellow-600 transition-colors">
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white p-6 rounded-sm border border-gray-100 shadow-sm sticky top-28">
            <h3 className="font-serif text-xl mb-4 text-gray-900">Categories</h3>
            <ul className="space-y-3 mb-8">
              {['All', 'Venues', 'Photography', 'Catering', 'Cakes', 'Florists', 'Music'].map(cat => (
                <li key={cat}>
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input type="checkbox" className="form-checkbox text-[var(--color-primary)] focus:ring-[var(--color-primary)] h-4 w-4 rounded-sm border-gray-300" />
                    <span className="text-gray-600 hover:text-[var(--color-primary)] transition-colors">{cat}</span>
                  </label>
                </li>
              ))}
            </ul>
            
            <h3 className="font-serif text-xl mb-4 text-gray-900">Rating</h3>
            <ul className="space-y-3">
              {[5, 4, 3].map(rating => (
                <li key={rating}>
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input type="checkbox" className="form-checkbox text-[var(--color-primary)] focus:ring-[var(--color-primary)] h-4 w-4 rounded-sm border-gray-300" />
                    <span className="text-gray-600 flex items-center">
                      {rating} Stars & Up
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Results */}
        <div className="flex-grow">
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-500">Showing {vendors.length} vendors</p>
            <select className="border border-gray-200 rounded-sm px-4 py-2 bg-white text-gray-600 outline-none focus:border-[var(--color-primary)]">
              <option>Recommended</option>
              <option>Highest Rated</option>
              <option>Most Reviewed</option>
            </select>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {vendors.map((vendor) => (
              <VendorCard key={vendor.id} {...vendor} />
            ))}
          </div>
          
          {/* Pagination */}
          <div className="mt-16 flex justify-center space-x-2">
            <button className="w-10 h-10 border border-gray-200 flex items-center justify-center rounded-sm text-gray-500 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors">1</button>
            <button className="w-10 h-10 bg-[var(--color-primary)] text-white flex items-center justify-center rounded-sm">2</button>
            <button className="w-10 h-10 border border-gray-200 flex items-center justify-center rounded-sm text-gray-500 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors">3</button>
          </div>
        </div>
      </div>
    </div>
  );
}
