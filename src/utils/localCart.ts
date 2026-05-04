export function getLocalCart() {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem("cart") || "[]");
}

export function saveLocalCart(cart: any[]) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

export function addToLocalCart(product: any, quantity: number = 1) {
  const cart = getLocalCart();

  const exist = cart.find((i: any) => i._id === product._id);

  if (exist) {
    exist.quantity += quantity;
  } else {
    cart.push({
      _id: product._id,
      title: product.title,
      price: product.price,
      images: product.images || [product.imageCover],
      quantity,
    });
  }

  saveLocalCart(cart);
  return cart;
}

export function clearLocalCart() {
  localStorage.removeItem("cart");
}