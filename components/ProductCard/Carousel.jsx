"use client";

import { useQuery } from "@apollo/client/react";
import Card from "./Card";
import ErrorToast from "../Toasts/ErrorToast";
import { GET_CARDS } from "@/graphql/queries";
import { CardSkeleton } from "./CardSkeleton";
import { motion } from "framer-motion";

export default function CardCarousel({
  searchQuery = "",
  selectedType = null,
}) {
  const { loading, error, data } = useQuery(GET_CARDS);

  if (loading)
    return (
      <section className="w-full py-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-10">
          <h2 className="text-4xl font-extrabold pt-10 text-orange-500 mb-2 text-center">
            Loading Products...
          </h2>
          <span className="block w-24 h-[5px] bg-orange-500 rounded-full animate-pulse" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5 lg:gap-6">
          <CardSkeleton />
        </div>
      </section>
    );

  if (error)
    return <ErrorToast message={`Error loading data: ${error.message}`} />;

  let cards = data?.cards || [];

  if (selectedType) {
    cards = cards.filter((c) => c.type === selectedType);
  }

  const filteredCards = cards.filter(
    (card) =>
      card.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (card.type && card.type.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <section className="w-full py-20 px-6 max-w-7xl mx-auto">
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5 lg:gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ staggerChildren: 0.1, duration: 0.6 }}
      >
        {filteredCards.length === 0 && (
          <p className="text-gray-400 col-span-full text-center">
            No results found.
          </p>
        )}
        {filteredCards.map((card, index) => (
          <motion.div
            className="pt-[130px]"
            key={card.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05, duration: 0.4 }}
          >
            <Card card={card} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
