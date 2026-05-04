
export type ApiResponse = {
  results: number;
  metadata: {
    currentPage: number;
    numberOfPages: number;
    limit: number;
    nextPage?: number;
  };
  data: Product[];
};

export type Product = {
  _id: string;

  title: string;
  slug: string;
  description: string;

  price: number;
  priceAfterDiscount?: number;

  quantity: number;
  sold: number;

  imageCover: string;
  images: string[];

  ratingsAverage: number;
  ratingsQuantity: number;

  category: {
    _id: string;
    name: string;
  };
  subcategory?: {
    _id: string;
    name: string;
    slug: string;
    category: string;
  }[];
  brand: {
    _id: string;
    name: string;
  };
};
