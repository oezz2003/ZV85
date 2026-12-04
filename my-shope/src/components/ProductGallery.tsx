"use client";

import { useState } from "react";

interface ProductGalleryProps {
  images: string[];
  name: string;
}

export default function ProductGallery({ images, name }: ProductGalleryProps) {
  const gallery = images.length > 0 ? images : [];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeImage = gallery[selectedIndex] || gallery[0] || "";

  return (
    <div className="space-y-4">
      <div className="luxury-card rounded-3xl p-8 bg-[#efe9e0] border border-[#e2d8cb] aspect-square flex items-center justify-center relative overflow-hidden shadow-lg">
        <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-[#c5eef2] border border-[#9edae1] text-xs font-semibold text-[#2a201c]">
          100% Certified Original
        </div>

        {activeImage && (
          <img
            src={activeImage}
            alt={name}
            className="max-h-full max-w-full object-contain filter drop-shadow-[0_16px_28px_rgba(92,71,56,0.2)] transition-all duration-300"
          />
        )}
      </div>

      {gallery.length > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
          {gallery.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`aspect-square rounded-xl p-2 bg-[#efe9e0] border transition cursor-pointer flex items-center justify-center overflow-hidden ${
                idx === selectedIndex
                  ? "border-[#2a201c] ring-2 ring-[#9edae1]"
                  : "border-[#e2d8cb] hover:border-[#8c7361]"
              }`}
            >
              <img
                src={img}
                alt={`${name} view ${idx + 1}`}
                className="max-h-full max-w-full object-contain"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
