import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function DigitalProductCard({ card }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHover, setIsHover] = useState(false);

  return (
    <div
      className="group relative flex flex-col bg-black/30 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg w-48 sm:w-56 border border-transparent transition-all duration-300 transform hover:scale-105 cursor-pointer"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      style={{
        boxShadow: isHover
          ? `${(mousePos.x - 96) / 10}px ${
              (mousePos.y - 96) / 10
            }px 20px rgba(249,115,22,0.7), 0 0 12px rgba(249,115,22,0.5)`
          : "0 0 8px rgba(249,115,22,0.4)",
      }}
    >
      <Link href={`product/${card.id}`} className="block">
        <div className="relative w-full h-32 sm:h-36 bg-gray-900 overflow-hidden rounded-t-2xl">
          <Image
            src={card.image}
            alt={card.name}
            width={500}
            height={500}
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          />
          {card.device && (
            <span className="absolute top-2 left-2 bg-orange-500 text-black text-xs font-semibold px-2 py-0.5 rounded-md z-20 shadow-sm">
              {card.device}
            </span>
          )}
        </div>

        <div className="flex-1 flex flex-col justify-between p-3 space-y-1">
          <h3 className="text-sm font-bold text-gray-100 line-clamp-2 group-hover:text-orange-500 transition-colors duration-300">
            {card.name}
          </h3>
          <p className="text-[13px] text-orange-400 font-semibold line-clamp-1">
            {card.price}$
          </p>

          <div className="mt-1 flex items-center justify-between">
            {card.type && (
              <span className="text-[10px] font-medium text-gray-400 uppercase">
                {card.type}
              </span>
            )}
            {card.id && (
              <button
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs bg-orange-500 text-black px-3 py-1 cursor-pointer rounded-md hover:bg-orange-600 transition-colors duration-300"
                onClick={(e) => e.stopPropagation()}
              >
                See Info
              </button>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
