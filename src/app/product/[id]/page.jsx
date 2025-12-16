'use client';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

// ================== DATA PRODUK ==================
const products = [
  { id: 1, name: 'Kulkas 2 Pintu - Sharp SJ-236MG', price: 2749000, rating: 4.8, image: '/images/kulkas.jpg', description: 'Kulkas 2 pintu hemat energi dengan teknologi cooling cepat dan kapasitas besar.' },
  { id: 2, name: 'Mesin Cuci - LG 7 Kg Front Load', price: 4100000, rating: 4.5, image: '/images/mesincuci.jpg', description: 'Mesin cuci hemat air dan listrik dengan sistem pencucian cepat.' },
  { id: 3, name: 'Dispenser - Polytron Bottom Load', price: 1569000, rating: 4.9, image: '/images/dispenser.jpg', description: 'Dispenser air panas dan dingin dengan sistem bottom load yang praktis.' },
  { id: 4, name: 'AC Split - Panasonic 1 PK', price: 4000000, rating: 4.6, image: '/images/ac.jpg', description: 'AC hemat energi dengan fitur pendingin cepat dan ramah lingkungan.' },
  { id: 5, name: 'Setrika - Philips GC160', price: 450000, rating: 4.3, image: '/images/setrika.jpg', description: 'Setrika dengan lapisan anti lengket dan pemanas cepat.' },
  { id: 6, name: 'Rice Cooker - Philips 2L', price: 830000, rating: 4.4, image: '/images/rice.jpg', description: 'Rice cooker hemat energi dengan kapasitas besar.' },
  { id: 7, name: 'Microwave - Sharp R-21D0(S)', price: 1050000, rating: 4.4, image: '/images/microwave.jpg', description: 'Microwave hemat energi dengan fitur pemanasan cepat.' },
  { id: 8, name: 'Blender - Miyako BL-101PL', price: 230000, rating: 4.4, image: '/images/blender.jpg', description: 'Blender kuat untuk kebutuhan dapur harian.' },
  { id: 9, name: 'Kompor Gas - Rinnai 2 Tungku', price: 560000, rating: 4.4, image: '/images/kompor.jpg', description: 'Kompor gas efisien dengan 2 tungku.' },
  { id: 10, name: 'TV LED - Samsung 32 Inch', price: 2488000, rating: 4.4, image: '/images/tv.jpg', description: 'TV LED hemat energi dengan tampilan jernih.' },
];

export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();

  
  
  const [cart, setCart] = useState([]);
  const [showAlert, setShowAlert] = useState(false);
  const [showCartMenu, setShowCartMenu] = useState(false);

  const product = products.find((p) => p.id === Number(id));

  // Load cart dari localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  // Fungsi tambah ke keranjang
  const addToCart = () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
  
    if (!isLoggedIn) {
      localStorage.setItem("redirectAfterLogin", `/product/${id}`);
      router.push("/login");
      return;
    }
  
    const newCart = [...cart, product];
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 2000);
  };
  

  const handleBuyNow = () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
  
    if (!isLoggedIn) {
      localStorage.setItem("redirectAfterLogin", "/checkout");
      router.push("/login");
      return;
    }
  
    // ⬇️ MASUKKAN PRODUK KE CART DULU
    const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
  
    const newCart = [...savedCart, product];
  
    localStorage.setItem("cart", JSON.stringify(newCart));
  
    router.push("/checkout");
  };
  

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-lg">Produk tidak ditemukan 😢</p>
        <button onClick={() => router.back()} className="mt-4 px-4 py-2 bg-[#4a6fa5] text-white rounded-md">
          Kembali
        </button>
      </div>
    );
  }

  const otherProducts = products.filter((p) => p.id !== Number(id));

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 bg-white">

      {/* ================== ALERT ================== */}
      {showAlert && (
  <div className="fixed top-6 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg z-50 text-sm font-semibold">
    ✅ Produk berhasil ditambahkan ke keranjang
  </div>
)}


      {/* ================== NAVBAR KERANJANG ================== */}
      <div className="w-full flex justify-end mb-8">
  <div className="relative">
    <button
      onClick={() => setShowCartMenu(!showCartMenu)}
      className="flex items-center gap-2 px-5 py-3 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition font-semibold"
    >
      🛒 Keranjang
      <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
        {cart.length}
      </span>
    </button>

    {showCartMenu && (
      <div className="absolute right-0 mt-3 bg-white border border-gray-200 rounded-2xl shadow-xl w-72 p-4 z-50">
        <h3 className="font-semibold text-gray-800 mb-3">
          Isi Keranjang
        </h3>

        {cart.length === 0 ? (
          <p className="text-gray-500 text-sm">Keranjang masih kosong</p>
        ) : (
          <div className="max-h-60 overflow-y-auto space-y-3">
            {cart.map((item, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="font-medium text-gray-700">
                  {item.name}
                </span>
                <span className="text-gray-600">
                  Rp {item.price.toLocaleString("id-ID")}
                </span>
              </div>
            ))}
          </div>
        )}

        <button
          onClick={() => router.push("/checkout")}
          className="w-full mt-4 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition"
        >
          Checkout
        </button>
      </div>
    )}
  </div>
</div>


      {/* ================== DETAIL PRODUK ================== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* FOTO PRODUK */}
        <div className="relative w-full h-[480px] bg-white rounded-2xl shadow-sm border p-6">
  <Image
    src={product.image}
    alt={product.name}
    fill
    className="object-contain"
  />
</div>


        {/* DETAIL PRODUK */}
        <div>
  <span className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-xs font-semibold">
    Official Store
  </span>

  <h1 className="text-3xl font-bold mt-4 text-gray-800 leading-snug">
    {product.name}
  </h1>

  <div className="flex items-center gap-3 mt-3 text-sm text-gray-500">
    <span className="text-yellow-500 font-semibold">
      ⭐ {product.rating}
    </span>
    <span>| Terjual 100+</span>
  </div>

  <div className="mt-6">
    <p className="line-through text-gray-400 text-lg">
      Rp {(product.price + 1500000).toLocaleString("id-ID")}
    </p>
    <p className="text-3xl font-extrabold text-gray-800">
      Rp {product.price.toLocaleString("id-ID")}
    </p>
  </div>

  <p className="mt-4 text-gray-600 text-sm leading-relaxed">
    {product.description}
  </p>


          {/* Tombol */}
          <div className="mt-8 flex gap-4">
  <button
    onClick={handleBuyNow}
    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold shadow-md transition"
  >
    Beli Sekarang
  </button>

  <button
    onClick={addToCart}
    className="flex-1 border border-gray-300 py-4 rounded-xl font-semibold hover:bg-gray-100 transition"
  >
    + Keranjang
  </button>
</div>


        </div>
      </div>

      {/* ================== PRODUK LAINNYA ================== */}
      <h2 className="text-2xl font-semibold mt-14 mb-4 text-[#374151]">Produk Lainnya</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
  {otherProducts.map((item) => (
    <Link
      key={item.id}
      href={`/product/${item.id}`}
      className="bg-white border rounded-2xl p-4 shadow-sm hover:shadow-md transition"
    >
      <div className="relative w-full h-40">
        <Image src={item.image} alt={item.name} fill className="object-contain" />
      </div>
      <p className="mt-3 font-semibold text-sm text-gray-800 line-clamp-2">
        {item.name}
      </p>
      <p className="text-gray-800 font-bold text-sm mt-1">
        Rp {item.price.toLocaleString("id-ID")}
      </p>
    </Link>
  ))}
</div>


      {/* BACK HOME */}
      <div className="mt-10 flex justify-center">
        <button
          onClick={() => router.push('/')}
          className="px-6 py-3 bg-[#A7C8F2] hover:bg-[#94B9E0] text-[#374151] rounded-lg shadow transition font-semibold"
        >
          Kembali ke Home
        </button>
      </div>

    </div>
  );
}
