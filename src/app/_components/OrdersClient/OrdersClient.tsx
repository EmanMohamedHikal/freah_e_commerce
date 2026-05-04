"use client";

import OrderCard from "../OrderCard/OrderCard";
import ProductsHeader from "../ProductsHeader/ProductsHeader";
type Order = {
  _id: string;
  id: number;
  createdAt: string;
  totalOrderPrice: number;
  isPaid: boolean;
  isDelivered: boolean;
  shippingAddress: {
    city: string;
    details: string;
    phone: string;
  };
  cartItems: {
    _id: string;
    count: number;
    price: number;
    product: {
      title: string;
      imageCover: string;
    };
  }[];
};

export default function OrdersClient({ orders }: { orders: Order[] }) {
  return (
    <>
      <ProductsHeader
        title="My Orders"
        type="orders"
        ordersCount={orders.length}
      />
      <div className="space-y-4">
        {orders.map((order) => (
          <OrderCard key={order._id} order={order} />
        ))}
      </div>
    </>
  );
}
