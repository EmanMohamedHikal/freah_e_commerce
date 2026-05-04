import Image from "next/image";
import Link from "next/link";

import { FaEye, FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { FaArrowsRotate } from "react-icons/fa6";

import { Product } from "@/types/product";
import AddToCartButton from "../AddToCartButton/AddToCartButton";
import WishlistButton from "./../WishlistButton/WishlistButton";

/* Component النجوم */
function RatingStars({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex text-yellow-400">
      {/* full */}
      {Array.from({ length: fullStars }).map((_, i) => (
        <FaStar key={`full-${i}`} />
      ))}

      {/* half */}
      {hasHalfStar && <FaStarHalfAlt />}

      {/* empty */}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <FaRegStar key={`empty-${i}`} />
      ))}
    </div>
  );
}

/*  Product Card */
export default function ProductCard({
  product,
  isInWishlist,
}: {
  product: Product;
  isInWishlist: boolean;
}) {
  const hasDiscount =
    product.priceAfterDiscount != null &&
    product.priceAfterDiscount < product.price;
  const discountPercent = hasDiscount
    ? Math.round(
        ((product.price - product.priceAfterDiscount!) / product.price) * 100,
      )
    : 0;

  return (
    <div
      className="bg-white border border-gray-200 rounded-lg overflow-hidden 
shadow-sm hover:shadow-lg transition duration-300 ease-out group hover:-translate-y-1"
    >
      {/* IMAGE */}
      <div className="relative">
        <Image
          src={product.imageCover}
          alt={product.title}
          width={300}
          height={300}
          className="w-full h-60 object-contain bg-white"
        />

        {/* SALE */}
        {hasDiscount && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded">
            -{discountPercent}%
          </span>
        )}

        {/* ACTIONS */}
        <div className="absolute top-3 right-3 flex flex-col space-y-2">
       <WishlistButton
  productId={product._id}
  initialState={isInWishlist}
  variant="icon"
/>
          <button className="bg-white h-8 w-8 rounded-full flex items-center justify-center shadow-sm text-gray-600 hover:text-green-600 transition">
            <FaArrowsRotate />
          </button>
          <Link
            href={`/products/${product._id}`}
            className="bg-white h-8 w-8 rounded-full flex items-center justify-center shadow-sm text-gray-600 hover:text-green-600 transition"
          >
            <FaEye />
          </Link>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-4">
        {/* CATEGORY */}
        <div className="text-xs text-gray-500 mb-1">
          {product.category?.name}
        </div>

        {/* TITLE */}
        <h3 className="font-medium mb-1">
          <Link href={`/products/${product._id}`} className="line-clamp-2">
            {product.title}
          </Link>
        </h3>

        {/*  RATING */}
        <div className="flex items-center mb-2">
          <div className="mr-2">
            <RatingStars rating={product.ratingsAverage} />
          </div>

          <span className="text-xs text-gray-500">
            {product.ratingsAverage} ({product.ratingsQuantity})
          </span>
        </div>

        {/* PRICE */}
        <div className="flex items-center justify-between">
          <div>
            <span
              className={`text-lg font-bold ${
                hasDiscount ? "text-green-600" : "text-gray-800"
              }`}
            >
              {hasDiscount ? product.priceAfterDiscount : product.price} EGP
            </span>

            {hasDiscount && (
              <span className="text-sm text-gray-400 line-through ml-2">
                {product.price} EGP
              </span>
            )}
          </div>
          <AddToCartButton product={product} variant="icon" />{" "}
        </div>
      </div>
    </div>
  );
}
