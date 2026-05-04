import Link from "next/link";
import { FaFilter, FaXmark, FaBoxOpen } from "react-icons/fa6";
import ProductCard from "../_components/ProductCard/ProductCard";
import { Product } from "@/types/product";
import ProductsHeader from "../_components/ProductsHeader/ProductsHeader";
import type { Metadata } from "next";
import { getWishlistIds } from "@/lib/wishlist";


type Params = {
  subcategory?: string;
  category?: string;
  brand?: string;
};


type PageProps = {
  searchParams: Promise<Params>;
};

async function getEntityName(params: Params) {
  const { subcategory, category, brand } = params;

  try {
    let url = "";

    if (subcategory)
      url = `https://ecommerce.routemisr.com/api/v1/subcategories/${subcategory}`;
    else if (category)
      url = `https://ecommerce.routemisr.com/api/v1/categories/${category}`;
    else if (brand)
      url = `https://ecommerce.routemisr.com/api/v1/brands/${brand}`;

    if (!url) return "All Products";

    const res = await fetch(url, { next: { revalidate: 3600 } });
    const data = await res.json();

    return data?.data?.name || "Products";
  } catch {
    return "Products";
  }
}


export async function generateMetadata({
  searchParams,
}: {
  searchParams: Params;
}): Promise<Metadata> {
  const name = await getEntityName(searchParams);

  const { category, subcategory, brand } = searchParams;

  const query = category
    ? `?category=${category}`
    : subcategory
      ? `?subcategory=${subcategory}`
      : brand
        ? `?brand=${brand}`
        : "";

  return {
    title: `${name} | FreshCart`,
    description: `Browse ${name} on FreshCart with best prices and offers.`,
    alternates: {
      canonical: `/products${query}`,
    },
  };
}


export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;

  const { subcategory, category, brand } = params;
  const wishlistIds = await getWishlistIds();

  
  let url = "https://ecommerce.routemisr.com/api/v1/products";

  if (subcategory) url += `?subcategory[in]=${subcategory}`;
  else if (category) url += `?category[in]=${category}`;
  else if (brand) url += `?brand=${brand}`;

  
  const res = await fetch(url, {
    next: { revalidate: 60 },
  });

  const data = await res.json();
  const products: Product[] = data?.data || [];

  
const title = await getEntityName(params);
  let type: "category" | "subcategory" | "brand" | "all" = "all";
  if (subcategory) type = "subcategory";
  else if (category) type = "category";
  else if (brand) type = "brand";

  return (
    <main className="min-h-screen bg-gray-50/50">

      {/* HEADER */}
      <ProductsHeader title={title} type={type} />

      <div className="container mx-auto px-4 py-8">
        {/* FILTERS */}
        {(subcategory || category) && (
          <div className="mb-6 flex items-center gap-3 flex-wrap">
            <span className="flex items-center gap-2 text-sm text-gray-600">
              <FaFilter /> Active Filters:
            </span>

            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium hover:bg-emerald-200 transition"
            >
              {title}
              <FaXmark className="text-xs" />
            </Link>

            <Link
              href="/products"
              className="text-sm text-gray-500 hover:text-gray-700 underline"
            >
              Clear all
            </Link>
          </div>
        )}

        {/* COUNT */}
        <div className="mb-6 text-sm text-gray-500">
          Showing {products.length} products
        </div>

        {/* EMPTY */}
        {products.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-5">
              <FaBoxOpen className="text-3xl text-gray-400" />
            </div>

            <h1 className="text-lg font-bold text-gray-900 mb-2">
              No Products Found
            </h1>

            <p className="text-gray-500 mb-6">
              No products match your current filters.
            </p>

            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition"
            >
              View All Products
            </Link>
          </div>
        ) : (
          /* PRODUCTS */
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                isInWishlist={wishlistIds.includes(product._id)}
              />
            ))}{" "}
          </div>
        )}
      </div>
    </main>
  );
}
