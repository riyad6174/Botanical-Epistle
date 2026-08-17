"use client";

import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import type { Plant } from "../../data/plants";

export default function AddToCartActions({ plant }: { plant: Plant }) {
  const router = useRouter();
  const { addToCart } = useCart();

  const cartItem = {
    id: plant.id,
    name: plant.name,
    price: plant.price,
    priceText: plant.priceText,
    image: plant.image,
    slug: plant.slug,
  };

  return (
    <div className="flex gap-4 pt-4 border-t border-outline-variant/30">
      <button
        onClick={() => addToCart(cartItem)}
        className="flex-1 bg-primary text-on-primary font-body font-medium text-label-md py-4 rounded-lg hover:opacity-90 transition-opacity"
      >
        Add to Cart
      </button>
      <button
        onClick={() => {
          addToCart(cartItem);
          router.push("/checkout");
        }}
        className="flex-1 bg-white border-2 border-primary text-primary font-body font-medium text-label-md py-4 rounded-lg hover:bg-primary hover:text-on-primary transition-colors"
      >
        Order Now
      </button>
    </div>
  );
}
