import Image from "next/image";
import Link from "next/link";

interface VendorCardProps {
  id: string;
  name: string;
  category: string;
  location: string;
  image: string;
  rating: number;
}

export default function VendorCard({ id, name, category, location, image, rating }: VendorCardProps) {
  return (
    <Link href={`/vendors/${id}`} className="group flex flex-col bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 h-full">
      <div className="relative w-full aspect-square overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold flex items-center shadow-sm text-gray-800">
          <svg className="w-3 h-3 text-[var(--color-primary)] mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          {rating.toFixed(1)}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <p className="text-[var(--color-primary)] text-xs uppercase tracking-widest font-semibold mb-2">
          {category}
        </p>
        <h3 className="text-xl font-serif text-gray-900 mb-2 group-hover:text-[var(--color-primary)] transition-colors duration-200">
          {name}
        </h3>
        <p className="text-sm text-gray-500 mb-4 flex-grow">
          {location}
        </p>
        
        <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
          <span className="text-sm font-medium text-gray-900">View Profile</span>
          <svg className="w-4 h-4 text-gray-400 group-hover:text-[var(--color-primary)] transition-colors duration-200 transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
