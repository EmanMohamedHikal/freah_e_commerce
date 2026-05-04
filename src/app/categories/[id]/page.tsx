import Link from "next/link";
import Image from "next/image";
import { FaArrowLeft, FaArrowRight, FaFolderOpen } from "react-icons/fa";
import EmptyState from './../../../components/ui/empty-state';

type Category = {
  _id: string;
  name: string;
  image: string;
};

type SubCategory = {
  _id: string;
  name: string;
};
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  console.log("ID:", id);
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/categories/${id}`,
    { cache: "no-store" },
  );
  const categoryData = await res.json();

  // subcategories
  const subRes = await fetch(
    `https://ecommerce.routemisr.com/api/v1/categories/${id}/subcategories`,
    { cache: "no-store" },
  );
  const subData = await subRes.json();

  const category: Category = categoryData.data;
  const subcategories: SubCategory[] = subData.data;
  
  return (
   <div className="min-h-screen bg-gray-50/50">
  <div className="bg-gradient-to-br from-[#169c47] via-[#1BB152] to-[#4ade80] text-white">
    <div className="container mx-auto px-4 py-12 sm:py-16">

      <nav className="flex items-center gap-2 text-sm text-white/70 mb-6">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/categories">Categories</Link>
        <span>/</span>
        <span className="text-white font-medium">
          {category?.name || "Category"}
        </span>
      </nav>

      <div className="flex items-center gap-5">
        <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center overflow-hidden">
          {category?.image && (
            <Image
              src={category.image}
              alt={category.name}
              width={60}
              height={60}
            />
          )}
        </div>

        <div>
          <h1 className="text-3xl font-bold">
            {category?.name || "Category"}
          </h1>
          <p className="text-white/80">
            Choose a subcategory to browse products
          </p>
        </div>
      </div>
    </div>
  </div>

  {/* CONTENT */}
  <div className="container mx-auto px-4 py-10">

    

    {!subcategories.length ? (
      <EmptyState categoryId={id} categoryName={category?.name} />
    ) : (
      <>
        <h2 className="text-lg font-bold mb-6">
          {subcategories.length} Subcategories in {category?.name}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {subcategories.map((sub) => (
            <Link
              key={sub._id}
              href={`/products?subcategory=${sub._id}`}
              className="group bg-white rounded-2xl border p-6 shadow-sm hover:shadow-xl transition hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center mb-4">
                <FaFolderOpen className="text-emerald-600 text-2xl" />
              </div>

              <h3 className="font-bold text-lg mb-2">{sub.name}</h3>

              <div className="flex items-center gap-2 text-sm text-emerald-600 opacity-0 group-hover:opacity-100">
                Browse Products
                <FaArrowRight />
              </div>
            </Link>
          ))}
        </div>
      </>
    )}

  </div>
</div>
  );
}
