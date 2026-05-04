import { notFound } from "next/navigation";
import ProductGallery from "./ProductGallery";
import ProductInfo from "./ProductInfo";
import Breadcrumb from "@/app/_components/Breadcrumb/Breadcrumb";
import ProductTabs from "@/app/_components/ProductTabs/ProductTabs";
import SimilarProducts from "@/app/_components/SimilarProducts/SimilarProducts";
import { cookies } from "next/headers";
import ProductsHeader from "@/app/_components/ProductsHeader/ProductsHeader";


type MetadataProps = {
  params: {
    id: string;
  };
};

type WishlistResponse = {
  data: WishlistItem[];
};
type WishlistItem = {
  _id: string;
};
export async function getWishlistIds(): Promise<string[]> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return [];

  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
      headers: { token },
      cache: "no-store",
    });

    const data = await res.json();

    return data?.data?.map((item: WishlistItem) => item._id) ?? [];
  } catch {
    return [];
  }
}
export async function generateMetadata({ params }: MetadataProps) {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products/${params.id}`,
      { next: { revalidate: 3600 } },
    );

    const data = await res.json();
    const product = data?.data;

    if (!product) return {};

    return {
      title: `${product.title} | FreshCart`,
      description: product.description?.slice(0, 150),
      openGraph: {
        title: product.title,
        description: product.description,
        images: [product.imageCover],
      },
    };
  } catch {
    return {};
  }
}


type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function Page({ params }: PageProps) {
  const { id } = await params;

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products/${id}`,
    {
      next: { revalidate: 60 },
    },
  );

  if (!res.ok) return notFound();

  const data = await res.json();

  if (!data.data) return notFound();

  const product = data.data;
  const wishlistIds = await getWishlistIds();
  const isInWishlist = wishlistIds.includes(String(product._id));

  return (
    <>

      <ProductsHeader
    title={product.title}
    type="category" // أو "all"
  />


      <section className="py-6 bg-gray-50">
        <div className="container mx-auto px-4">
          {/*  BREADCRUMB */}
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              {
                label: product.category.name,
                href: `/categories/${product.category._id}`,
              },
              { label: product.title },
            ]}
          />

          {/*  CONTENT */}
          <div className="flex flex-col lg:flex-row gap-8 mt-6">
            {/* 🖼 GALLERY */}
            <div className="lg:w-1/4">
              <ProductGallery images={product.images} />
            </div>

            {/* INFO */}
            <div className="lg:w-3/4">
              <ProductInfo product={product} isInWishlist={isInWishlist} />{" "}
            </div>
          </div>
        </div>
      </section>

      <section>
        <ProductTabs product={product} />
      </section>

      <SimilarProducts product={product} />

    </>
  );
}
