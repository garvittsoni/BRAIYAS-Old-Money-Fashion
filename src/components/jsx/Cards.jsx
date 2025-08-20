import React, { useState, useEffect } from "react";

// Product Data
const products = [
  {
    name: "Old Money Club Polo - Black",
    price: "Rs. 1,299.00",
    images: ["/images/black1.jpg", "/images/black2.jpg", "/images/black3.png"],
  },
  {
    name: "Old Money Club Polo - White",
    price: "Rs. 1,299.00",
    images: ["/images/white1.jpg", "/images/white2.jpg", "/images/white3.jpg"],
  },
  {
    name: "Old Money Club Hoodie",
    price: "Rs. 1,999.00",
    images: ["/images/hoodie1.jpg", "/images/hoodie2.jpg", "/images/hoodie3.jpg"],
  },
  {
    name: "Old Money Club Cap",
    price: "Rs. 799.00",
    images: ["/images/cap1.jpg", "/images/cap2.jpg", "/images/cap3.jpg"],
  },
];

const ProductCard = ({ product }) => {
  const [index, setIndex] = useState(0);

  // Image auto-change logic
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % product.images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [product.images.length]);

  return (
    <div className="relative bg-white shadow-lg rounded-lg overflow-hidden w-64">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover -z-10"
      >
        <source src="/video/background.mp4" type="video/mp4" />
      </video>

      {/* Product Image (uniform size) */}
      <img
        src={product.images[index]}
        alt={product.name}
        className="w-full h-64 object-cover rounded-t-lg"
      />

      {/* Card Content */}
      <div className="p-4 text-center bg-white bg-opacity-80">
        <h3 className="text-base font-semibold">{product.name}</h3>
        <div className="text-yellow-500 text-sm">★★★★★</div>
        <p className="text-gray-800 font-bold">{product.price}</p>
      </div>
    </div>
  );
};

export default function ProductGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      {products.map((product, idx) => (
        <ProductCard key={idx} product={product} />
      ))}
    </div>
  );
}
