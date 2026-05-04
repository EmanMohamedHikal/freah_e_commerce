import { getWishlist } from "@/app/actions/wishlist";
import WishlistClient from "../_components/WishlistClient/WishlistClient";
import EmptyWishlist from "../_components/EmptyWishlist/EmptyWishlist";
import ProductsHeader from "../_components/ProductsHeader/ProductsHeader";
import { Metadata } from "next";

export default async function Page() {
  const res = await getWishlist();
  const data = res.data || [];

  if (!data.length) {
    return <EmptyWishlist />;
  }

  return (
    <main className="min-h-screen bg-gray-50/50">
      <ProductsHeader title="My Wishlist" type="wishlist" />
      <div className="container mx-auto px-4 py-8">
        <WishlistClient initialData={data} />
      </div>
    </main>
  );
}
