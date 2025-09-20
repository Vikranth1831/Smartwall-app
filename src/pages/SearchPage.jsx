import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

const products = [
  { id: 1, name: "Teddy Bear", category: "toys" },
  { id: 2, name: "Kids Story Book", category: "books" },
  { id: 3, name: "Doll", category: "toys" },
  { id: 4, name: "Coloring Book", category: "books" },
];

function SearchPage() {
  const [query, setQuery] = useState("");
  const { addToCart } = useAuth();

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex flex-col items-center p-4 sm:p-8 max-w-7xl mx-auto">
      <input
        type="text"
        placeholder="Search for products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full max-w-md p-3 border rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6 w-full max-w-4xl px-2 sm:px-0">
        {filtered.length === 0 ? (
          <p className="text-center col-span-full text-gray-500">
            No products found.
          </p>
        ) : (
          filtered.map((p) => (
            <div
              key={p.id}
              className="border p-4 rounded-lg shadow-md flex flex-col justify-between"
            >
              <h3 className="font-bold text-lg mb-4">{p.name}</h3>
              <button
                onClick={() => addToCart(p)}
                className="mt-auto bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600 transition"
              >
                Add to Cart
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default SearchPage;
