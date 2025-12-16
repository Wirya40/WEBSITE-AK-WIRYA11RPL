"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

export default function OrderDetailPage() {
  const params = useParams();
  const orderId = params.id;

  return (
    <section className="max-w-4xl mx-auto px-6 py-10">
      <Link
        href="/orders"
        className="text-sm text-blue-600 hover:underline"
      >
        ← Kembali ke Pesanan
      </Link>

      <h1 className="text-2xl font-bold mt-4">
        Detail Pesanan
      </h1>

      <p className="mt-2 text-gray-600">
        Order ID: <strong>{orderId}</strong>
      </p>

      {/* nanti bisa isi produk, total, status */}
    </section>
  );
}
