import { Product } from "@/types/product";
import { SimilarProductsHeader } from "../SimilarProductsHeader/SimilarProductsHeader";
import SimilarProductsSlider from "../SimilarProductsSlider/SimilarProductsSlider";

type Props = {
  product: Product;
};
export default async function SimilarProducts({ product }: Props) {
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products?category[in]=${product.category._id}&limit=10`,
  );

  const data = await res.json();

  const products = data.data.filter((p: Product) => p._id !== product._id);

  return (
    <section className="py-10">
      <div className="container mx-auto px-4">
        <SimilarProductsHeader />

        <SimilarProductsSlider products={products} />
      </div>
    </section>
  );
}
