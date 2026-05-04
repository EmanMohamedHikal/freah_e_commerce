import Link from "next/link";
import { FaArrowLeft, FaFolderOpen } from "react-icons/fa";

type Props = {
  categoryId: string;
  categoryName?: string;
};

export default function EmptyState({
  categoryId,
  categoryName = "this category",
}: Props) {
    
  return (
    <div className="container mx-auto px-4 py-10">

      {/*  BACK */}
      <Link
        href="/categories"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-green-600 transition-colors mb-6"
      >
        <FaArrowLeft />
        <span>Back to Categories</span>
      </Link>

      {/* EMPTY */}
      <div className="text-center py-20">

        <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-5">
          <FaFolderOpen className="text-3xl text-gray-400" />
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-2">
          No Subcategories Found
        </h3>

        <p className="text-gray-500 mb-6">
          This category doesn t have any subcategories yet.
        </p>

        <Link
          href={`/products?category=${categoryId}`}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors"
        >
          View All Products in {categoryName}
        </Link>

      </div>
    </div>
  );
}