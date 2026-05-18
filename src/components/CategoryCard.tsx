import Image from "next/image";
import Link from "next/link";

interface CategoryCardProps {
  title: string;
  image: string;
  href: string;
}

export default function CategoryCard({ title, image, href }: CategoryCardProps) {
  return (
    <Link href={href} className="group relative block w-full aspect-[4/5] overflow-hidden rounded-sm shadow-md">
      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
      />
      {/* Gradient overlay for text */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
      
      <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col items-center">
        <h3 className="text-white text-2xl font-serif tracking-wide mb-2 transform transition-transform duration-300 group-hover:-translate-y-2">
          {title}
        </h3>
        <div className="w-12 h-[1px] bg-[var(--color-primary)] opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"></div>
      </div>
    </Link>
  );
}
