import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const formatINR = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(n);

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/products/${id}`)
      .then((res) => {
        if (res.ok) return res.json();
        if (res.status === 404) {
          setNotFound(true);
          return null;
        }
        throw new Error("Error fetching product");
      })
      .then((data) => {
        if (data) setProduct(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        setNotFound(true);
      });
  }, [id]);

  if (loading) return <p className="text-center py-10">Loading...</p>;

  if (notFound || !product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] px-4">
        <h2 className="text-xl font-bold text-red-500">Product Not Found</h2>
        <button
          onClick={() => navigate("/")}
          className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-white shadow-lg rounded-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
        {/* Product Image */}
        <div>
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-64 sm:h-80 md:h-96 object-cover rounded-lg shadow-md"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-start">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 truncate">{product.title}</h1>
          <p className="mt-2 text-sm text-gray-500">Code: {product.code}</p>
          <p className="mt-1 text-xs sm:text-sm text-indigo-600 font-semibold">Category: {product.category}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-2xl font-bold text-emerald-600">{formatINR(product.price)}</span>
            <span className="line-through text-gray-400 text-sm sm:text-base">{formatINR(product.mrp)}</span>
            <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs font-semibold select-none whitespace-nowrap">
              Save {Math.round(((product.mrp - product.price) / product.mrp) * 100)}%
            </span>
          </div>

          <p className="mt-6 text-gray-600 text-sm sm:text-base leading-relaxed">
            This is one of our premium Smart Wall products in the{" "}
            <span className="font-medium">{product.category}</span> category.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:gap-6">
            <button
              onClick={() => addToCart({ ...product, id: product.code })}
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition flex-1"
            >
              Add to Cart
            </button>
            <button
              onClick={() => navigate(-1)}
              className="px-6 py-3 border rounded-lg hover:bg-gray-100 transition flex-1"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
