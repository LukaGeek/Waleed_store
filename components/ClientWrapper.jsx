"use client";

import { useState } from "react";
import Navbar from "./Navbar";
import CardCarousel from "./ProductCard/Carousel";
import TypeFilter from "./FilterBar";

export default function ClientWrapper({ children }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState(null);

  return (
    <>
      <Navbar setSearchQuery={setSearchQuery} />
      <TypeFilter
        selectedType={selectedType}
        setSelectedType={setSelectedType}
      />
      <CardCarousel searchQuery={searchQuery} selectedType={selectedType} />
      {children}
    </>
  );
}
