"use client";

import { useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { FiSearch, FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";
import Link from "next/link";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";

export default function Navbar({ searchQuery, setSearchQuery }) {
  const navRef = useRef(null);
  const searchRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleShortcut = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-black/30 backdrop-blur-md rounded-3xl shadow-lg border border-orange-500 transition-all duration-300 w-[90%] md:w-[70%] lg:w-[60%]"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="hidden xl:flex items-center gap-6">
          <Link
            href="/"
            className="text-gray-200 hover:text-orange-500 transition-colors duration-300"
          >
            Home
          </Link>
          <Link
            href="/products"
            className="text-gray-200 hover:text-orange-500 transition-colors duration-300"
          >
            Products
          </Link>
          <div className="relative">
            <Input
              ref={searchRef}
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-16 w-50 focus:w-70 text-gray-200 bg-black/30 border border-orange-500 focus:border-orange-400 focus:ring-0 transition-all duration-300 backdrop-blur-sm"
            />
            <FiSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" />
            <div className="absolute top-1/2 right-2 -translate-y-1/2 bg-white/20 backdrop-blur-sm border border-orange-400 text-orange-400 rounded px-2 py-0.5 text-xs font-semibold shadow-sm select-none">
              Ctrl + K
            </div>
          </div>
        </div>

        {/* shitty mobile menu bruvv */}
        <div className="xl:hidden flex items-center gap-4">
          <Popover open={menuOpen} onOpenChange={setMenuOpen}>
            <PopoverTrigger asChild>
              <button className="text-gray-200 p-2">
                {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-56 p-4 bg-black/90 text-gray-200 rounded-xl border border-orange-500 animate-fade-in">
              <div className="flex flex-col gap-4">
                <Link
                  href="#home"
                  className="hover:text-orange-500 transition-colors duration-300"
                >
                  Home
                </Link>
                <Link
                  href="#products"
                  className="hover:text-orange-500 transition-colors duration-300"
                >
                  Products
                </Link>

                <div className="relative">
                  <Input
                    ref={searchRef}
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-16 w-32 focus:w-full text-gray-200 bg-black/30 border border-orange-500 focus:border-orange-400 focus:ring-0 transition-all duration-300 backdrop-blur-sm"
                  />
                  <FiSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" />
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </nav>
  );
}
