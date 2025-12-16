"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("midtrans");
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      localStorage.setItem("redirectAfterLogin", "/checkout");
      router.push("/login");
      return;
    }

    const saved = localStorage.getItem("cart");
    if (!saved) {
      router.push("/");
      return;
    }

    setCartItems(JSON.parse(saved));
  }, [router]);

  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * (item.quantity ?? 1),
    0
  );

  const handlePay = () => {
    if (!address) {
      alert("Alamat rumah wajib diisi");
      return;
    }

    const order = {
      id: "ORD-" + Date.now(),
      items: cartItems,
      address,
      paymentMethod,
      total,
      date: new Date().toISOString().slice(0, 10),
      status: "Berhasil",
    };

    const existing = JSON.parse(localStorage.getItem("orders") || "[]");
    localStorage.setItem("orders", JSON.stringify([order, ...existing]));
    localStorage.removeItem("cart");

    setShowSuccess(true);

    setTimeout(() => {
      router.push("/orders");
    }, 2000);
  };

  return (
    <section className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">Payment</h1>

      {/* Payment Method */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">
          Select Payment Method
        </h2>

        {[
          { id: "midtrans", label: "Midtrans (Virtual Account)" },
          { id: "credit", label: "Credit Card (Stripe)" },
          { id: "qris", label: "QRIS / E-Wallet" },
        ].map((m) => (
          <label
            key={m.id}
            className="flex items-center gap-3 py-2 cursor-pointer"
          >
            <input
              type="radio"
              checked={paymentMethod === m.id}
              onChange={() => setPaymentMethod(m.id)}
              className="accent-blue-600"
            />
            <span className="text-sm">{m.label}</span>
          </label>
        ))}
      </div>

      {/* Address */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Alamat Rumah</h2>
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Masukkan alamat lengkap pengiriman"
          className="w-full border border-gray-300 rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={4}
        />
      </div>

      {/* Order Summary */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

        {cartItems.map((item, index) => (
          <div
            key={index}
            className="flex justify-between py-2 text-sm"
          >
            <span>
              {item.name} × {item.quantity ?? 1}
            </span>
            <span>
              Rp {(item.price * (item.quantity ?? 1)).toLocaleString("id-ID")}
            </span>
          </div>
        ))}

        <div className="border-t my-4" />

        <div className="flex justify-between text-base font-semibold">
          <span>Total</span>
          <span>Rp {total.toLocaleString("id-ID")}</span>
        </div>
      </div>

      <button
        onClick={handlePay}
        className="mt-8 w-full bg-blue-600 hover:bg-blue-700 transition text-white py-4 rounded-2xl font-semibold text-lg"
      >
        Pay Now
      </button>

      {/* SUCCESS MODAL */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-[90%] max-w-sm text-center shadow-lg">
            <div className="text-green-500 text-4xl mb-4">✓</div>
            <h3 className="text-lg font-semibold mb-2">
              Transaksi Berhasil
            </h3>
            <p className="text-sm text-gray-500">
              Pesanan kamu sedang diproses
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
