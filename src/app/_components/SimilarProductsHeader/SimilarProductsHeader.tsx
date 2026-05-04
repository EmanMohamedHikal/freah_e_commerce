import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export function SimilarProductsHeader() {
  return (
    <div className="flex justify-between items-center mb-6 ">
      <div className="flex items-center gap-3">
        <div className="h-8 w-1.5 bg-gradient-to-b from-emerald-500 to-emerald-700 rounded-full" />
        <h2 className="text-2xl font-bold text-gray-800">
          You May Also <span className="text-emerald-600">Like</span>
        </h2>
      </div>

      <div className="flex space-x-2">
        <button className="custom-prev h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-primary-100 hover:text-primary-600 transition">
          <FaChevronLeft />
        </button>

        <button className="custom-next h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-primary-100 hover:text-primary-600 transition">
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
}