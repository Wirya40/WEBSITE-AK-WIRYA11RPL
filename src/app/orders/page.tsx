"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("orders");
    if (saved) {
      setOrders(JSON.parse(saved));
    }
  }, []);

  return (
    <section className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">Pesanan Saya</h1>

      <Link
        href="/"
        className="inline-block mb-6 text-sm text-blue-600"
      >
        ← Back to Home
      </Link>

      {orders.length === 0 ? (
        <p className="text-gray-500">Belum ada pesanan</p>
      ) : (
        <div className="grid gap-4">
          {orders.map((o) => (
            <div
              key={o.id}
              className="bg-white p-5 rounded-xl border shadow-sm"
            >
              <p className="font-semibold">{o.id}</p>
              <p className="text-sm text-gray-500">{o.date}</p>
              <p className="text-[#4a6fa5] font-medium">{o.status}</p>
              <p className="mt-2 font-semibold">
              Total: Rp {(o.total ?? 0).toLocaleString("id-ID")}

              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
