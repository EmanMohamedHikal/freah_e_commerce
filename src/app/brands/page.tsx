import Link from "next/link";
import Image from "next/image";
import { FaTags } from "react-icons/fa";
import { Metadata } from "next";

type Brand = {
  _id: string;
  name: string;
  image: string;
};
export const metadata: Metadata = {
  title: "FreshCart | Brands"
};
export default async function BrandsPage() {
  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/brands",
    { cache: "no-store" }
  );

  const data = await res.json();
  const brands: Brand[] = data.data;

  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="bg-gradient-to-br from-violet-600 via-violet-500 to-purple-400 text-white">
        <div className="container mx-auto px-4 py-12 sm:py-16">
          <nav className="flex items-center gap-2 text-sm text-white/70 mb-6">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <span className="text-white font-medium">Brands</span>
          </nav>

          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
              <FaTags className="text-3xl" />
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl font-bold">
                Top Brands
              </h1>
              <p className="text-white/80">
                Shop from your favorite brands
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* GRID */}
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {brands.map((brand) => (
            <Link
              key={brand._id}
              href={`/products?brand=${brand._id}`}
              className="group bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition hover:-translate-y-1"
            >
              {/* IMAGE */}
              <div className="aspect-square bg-gray-50 rounded-xl flex items-center justify-center p-4 mb-3">
                <Image
                  src={brand.image}
                  alt={brand.name}
                  width={120}
                  height={120}
                  className="object-contain group-hover:scale-110 transition"
                />
              </div>

              {/* NAME */}
              <h3 className="text-sm font-semibold text-center group-hover:text-violet-600">
                {brand.name}
              </h3>

              {/* HOVER TEXT */}
              <div className="text-center mt-2 opacity-0 group-hover:opacity-100 transition">
                <span className="text-xs text-violet-600">
                  View Products →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}