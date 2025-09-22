"use client";
import React, { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import Link from "next/link";
import { selectAllProducts } from "@/redux/reducers/products/productSlice";

export default function SearchBar() {
  const products = useSelector(selectAllProducts);
  const [query, setQuery] = useState("");
  const [show, setShow] = useState(false);
  const ref = useRef();

  const results = query
    ? products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
    : [];

  useEffect(() => {
    const hide = (e) => !ref.current?.contains(e.target) && setShow(false);
    document.addEventListener("mousedown", hide);
    return () => document.removeEventListener("mousedown", hide);
  }, []);

  return (
    <div className="relative w-full" ref={ref}>
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setShow(true);
        }}
        className="w-full border border-gray-300 rounded-md bg-white" style={{ padding: '10px 20px' }}
      />
      <i className="ri-search-line absolute right-3 top-2.5 text-xl text-gray-500"></i>

      {show && (
        <div className="absolute z-50 w-full bg-white border border-gray-300 mt-1 rounded-md shadow-lg max-h-60 overflow-y-auto">
          {results.length > 0 ? results.map(p => (
            <Link
              key={p.id}
              href={`/products/${p.id}`}
              className="block px-4 py-2 hover:bg-gray-100"
              onClick={() => setShow(false)}
            >
              {p.name}
            </Link>
          )) : (
            <div className="px-4 py-2 text-gray-500">No products found.</div>
          )}
        </div>
      )}
    </div>
  );
}
