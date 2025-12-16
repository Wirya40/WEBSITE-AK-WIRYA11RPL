'use client';

import ProductCard from "./ProductCard";

export interface Product {
  id: number;
  name: string;
  price: number;
  rating: number;
  image: string;
  tag?: string;
}

interface ProductGridProps {
  products: Product[];
  addToCart: (product: Product) => void;
}

export default function ProductGrid({ products, addToCart }: ProductGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          p={p}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}
