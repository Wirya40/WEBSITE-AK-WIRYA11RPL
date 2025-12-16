'use client';

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Product } from "./ProductGrid";

interface ProductCardProps {
  p: Product;
  addToCart: (product: Product) => void;
}

export default function ProductCard({ p, addToCart }: ProductCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl shadow-md border 
                 flex flex-col overflow-hidden 
                 hover:shadow-xl transition"
    >
      {/* 🔗 AREA KLIK KE DETAIL */}
      <Link
        href={`/product/${p.id}`}
        className="block focus:outline-none"
      >
        {/* IMAGE */}
        <div className="relative aspect-square bg-gray-50 flex items-center justify-center">
          <span className="absolute top-3 left-3 bg-blue-600 text-white 
                           text-xs font-semibold px-3 py-1 rounded-full z-10">
            Official
          </span>

          <Image
            src={p.image}
            alt={p.name}
            width={220}
            height={220}
            className="object-contain max-w-[85%] max-h-[85%]"
          />
        </div>

        {/* TITLE */}
        <div className="p-4 pb-0">
          <h4 className="font-semibold text-gray-800 text-sm line-clamp-2">
            {p.name}
          </h4>
        </div>
      </Link>

      {/* PRICE + ACTION */}
      <div className="p-4 pt-2 flex flex-col flex-1">
        <p className="text-gray-900 font-bold text-base mb-4">
          Rp {p.price.toLocaleString("id-ID")}
        </p>

        <button
          onClick={() => addToCart(p)}
          className="mt-auto bg-blue-600 text-white py-3 rounded-xl
                     font-semibold hover:bg-blue-700 transition"
        >
          🛒 Tambah ke Keranjang
        </button>
      </div>
    </motion.article>
  );
}
