"use client";

import { GET_CARDS } from "@/graphql/queries";
import { useQuery } from "@apollo/client/react";

export default function TypeFilter({ selectedType, setSelectedType }) {
  const { loading, data, error } = useQuery(GET_CARDS);

  if (loading) {
    return <p className="text-gray-400 text-center mt-8">Loading...</p>;
  }

  if (error) {
    return (
      <p className="text-red-500 text-center mt-8">
        Error loading products: {error.message}
      </p>
    );
  }

  const cards = data?.cards || [];
  const uniqueTypes = [...new Set(cards.map((c) => c.type))];

  return (
    <nav className="fixed top-22 left-1/2 -translate-x-1/2 z-50 bg-black/30 backdrop-blur-md rounded-3xl shadow-lg border border-orange-500 transition-all duration-300 w-[40%] md:w-[40%] lg:w-[40%]">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="hidden xl:flex items-center gap-6 text-white">
          {uniqueTypes.map((type) => (
            <button
              key={type}
              onClick={() =>
                setSelectedType(selectedType === type ? null : type)
              }
              className={`cursor-pointer transition-colors duration-300 ${
                selectedType === type
                  ? "text-orange-500 font-semibold"
                  : "hover:text-orange-500"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
