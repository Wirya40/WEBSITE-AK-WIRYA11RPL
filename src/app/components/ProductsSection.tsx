'use client';

import { useState, useEffect } from "react";
import ProductSkeleton from "./ProductSkeleton";
import ProductGrid, { Product } from "./ProductGrid";

interface ProductsSectionProps {
  products: Product[];
  loadingProducts: boolean;
  addToCart: (product: Product) => void;
}

export default function ProductsSection({
  products,
  loadingProducts,
  addToCart,
}: ProductsSectionProps) {
  const [showSkeleton, setShowSkeleton] = useState(true);

  const SKELETON_DURATION = 300000; // 5 menit

  useEffect(() => {
    if (!loadingProducts) {
      const timeout = setTimeout(() => {
        setShowSkeleton(false);
      }, SKELETON_DURATION);

      return () => clearTimeout(timeout);
    } else {
      setShowSkeleton(true);
    }
  }, [loadingProducts]);

  return (
    <section className="max-w-7xl mx-auto px-6 mb-24">
      <h3 className="text-3xl font-extrabold text-[#4a6fa5] mb-6">
        Our Products
      </h3>

      <div className="min-h-[900px] relative">
        <ProductSkeleton count={products.length || 8} show={showSkeleton} />

        {!showSkeleton && (
          <ProductGrid products={products} addToCart={addToCart} />
        )}
      </div>
    </section>
  );
}
