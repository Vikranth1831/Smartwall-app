import React, { useMemo, useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import io from "socket.io-client";

// Remove static PRODUCTS array!

export default function Products({ selectedCategory }) {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const perPage = 12;

  // Fetch products from backend and handle live updates
  useEffect(() => {
    // Initial fetch from REST API
    fetch("/api/products")
      .then(res => res.json())
      .then(setProducts);

    // Connect to Socket.IO for real-time updates
    const socket = io("http://localhost:5000"); // Change if backend uses a different port

    // Listen for product creation
    socket.on("productCreated", product => {
      setProducts(prev => [product, ...prev]);
    });

    // Listen for product update
    socket.on("productUpdated", updated => {
      setProducts(prev => prev.map(p => p.code === updated.code ? updated : p));
    });

    // Listen for product delete
    socket.on("productDeleted", deleted => {
      setProducts(prev => prev.filter(p => p.code !== deleted.code));
    });

    // Cleanup socket connection when component is unmounted
    return () => socket.disconnect();
  }, []);

  // category background colors (unchanged)
  const categoryBg = {
    DIGITAL: "bg-gradient-to-br from-yellow-50 to-yellow-100",
    MAGNETIC: "bg-gradient-to-br from-pink-50 to-pink-100",
    CURRICULUM: "bg-gradient-to-br from-blue-50 to-cyan-100",
    LOGICAL: "bg-gradient-to-br from-indigo-50 to-indigo-100",
    JUMP: "bg-gradient-to-br from-green-50 to-green-100",
    LANGUAGE: "bg-gradient-to-br from-red-50 to-red-100",
    CULTURE: "bg-gradient-to-br from-orange-50 to-orange-100",
    ALL: "bg-[rgb(213,198,156)]/40",
  };

  // dynamic heading titles (unchanged)
  const categoryTitles = {
    DIGITAL: "Digital Wall Painting Arts",
    MAGNETIC: "Magnetic Interactive Games",
    CURRICULUM: "Curriculum Mapping Games",
    LOGICAL: "Logical Games on the Wall",
    JUMP: "Jump-N-Joy Floor Games",
    LANGUAGE: "Language Learning Games",
    CULTURE: "Cultural Learning Products",
    ALL: "Explore Products",
  };

  // Filter products based on selectedCategory (unchanged)
  const filtered = useMemo(() => {
    if (!selectedCategory || selectedCategory === "ALL") return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [selectedCategory, products]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));

  // Paginate items for current page (unchanged)
  const items = useMemo(() => {
    const start = (page - 1) * perPage;
    return filtered.slice(start, start + perPage);
  }, [filtered, page]);

  useEffect(() => setPage(1), [selectedCategory]);

  useEffect(() => {
    const el = document.getElementById("products-top");
    el && el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [page]);

  return (
    <section
      id="products-top"
      className={`${categoryBg[selectedCategory || "ALL"]} py-12 transition-all duration-500 px-4 sm:px-6 lg:px-8`}
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-8 transition-all duration-300">
          {categoryTitles[selectedCategory || "ALL"]}
        </h2>

        {/* Responsive Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {items.map((item) => (
            <div
              key={item.code}
              className="transition transform hover:-translate-y-2  border border-transparent"
            >
              <ProductCard item={item} />
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-10 flex items-center justify-center gap-2 flex-wrap">
          <button
            onClick={() => setPage(1)}
            disabled={page === 1}
            className={`px-3 py-1.5 rounded-full text-sm border transition ${
              page === 1
                ? "text-gray-400 border-gray-200 cursor-not-allowed"
                : "text-gray-700 border-gray-300 hover:border-indigo-400"
            }`}
          >
            First
          </button>
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className={`px-3 py-1.5 rounded-full text-sm border transition ${
              page === 1
                ? "text-gray-400 border-gray-200 cursor-not-allowed"
                : "text-gray-700 border-gray-300 hover:border-indigo-400"
            }`}
          >
            Prev
          </button>
          {[...Array(totalPages)].map((_, i) => {
            const n = i + 1;
            const active = n === page;
            return (
              <button
                key={n}
                onClick={() => setPage(n)}
                className={`w-9 h-9 rounded-full text-sm font-medium transition ${
                  active
                    ? "bg-indigo-600 text-white shadow-md"
                    : "text-gray-700 hover:bg-indigo-50 border border-gray-300"
                }`}
              >
                {n}
              </button>
            );
          })}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className={`px-3 py-1.5 rounded-full text-sm border transition ${
              page === totalPages
                ? "text-gray-400 border-gray-200 cursor-not-allowed"
                : "text-gray-700 border-gray-300 hover:border-indigo-400"
            }`}
          >
            Next
          </button>
          <button
            onClick={() => setPage(totalPages)}
            disabled={page === totalPages}
            className={`px-3 py-1.5 rounded-full text-sm border transition ${
              page === totalPages
                ? "text-gray-400 border-gray-200 cursor-not-allowed"
                : "text-gray-700 border-gray-300 hover:border-indigo-400"
            }`}
          >
            Last
          </button>
        </div>
      </div>
    </section>
  );
}
