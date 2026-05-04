import { addToCart } from "@/app/actions/cart";

export async function mergeLocalCartWithServer() {
  const localCart = JSON.parse(localStorage.getItem("cart") || "[]");

  if (!localCart.length) return;

  for (const item of localCart) {
    for (let i = 0; i < item.quantity; i++) {
      await addToCart(item._id);
    }
  }

  localStorage.removeItem("cart");
}