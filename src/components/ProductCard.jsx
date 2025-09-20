import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const formatINR = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(n);

export default function ProductCard({ item }) {
  const { addToCart } = useCart();
  const discountPct = Math.max(0, Math.round((1 - item.price / item.mrp) * 100));

  return (
    <div className="bg-white rounded-xl shadow-md group hover:shadow-xl hover:-translate-y-1 transition transform border w-full">
      <Link
        to={`/product/${item.code}`}
        className="block overflow-hidden aspect-[4/3] bg-gray-100"
      >
        <img
          src={item.image}
          alt={item.title ? item.title : "Product image"}
          className="w-full h-full object-cover transition-transform group-hover:scale-105"
        />
        {discountPct > 0 && (
          <span className="absolute top-3 left-3 bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs font-semibold select-none">
            Save {discountPct}%
          </span>
        )}
      </Link>

      <div className="p-4 flex flex-col h-full">
        <Link to={`/product/${item.code}`}>
          <h3 className="text-base font-semibold text-gray-900 truncate">{item.title}</h3>
        </Link>
        <p className="text-xs text-gray-500 mt-1 truncate">
          Code: {item.code} / {item.language || ""}
        </p>

        <div className="mt-2 flex items-center gap-2">
          <span className="text-xs line-through text-gray-400">{formatINR(item.mrp)}</span>
          <span className="text-xs font-semibold text-gray-700 bg-yellow-100 px-2 py-0.5 rounded">
            Dis: {discountPct}%
          </span>
        </div>

        <div className="mt-1 text-emerald-600 font-bold text-base">{formatINR(item.price)}</div>

        <div className="mt-4 flex gap-2">
          <button
            onClick={() => addToCart({ ...item, id: item.code })}
            className="flex-1 py-2 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
          >
            Add to Cart
          </button>
          <Link
            to={`/product/${item.code}`}
            className="flex-1 py-2 px-3 text-sm border rounded-md text-center transition hover:bg-indigo-50"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
