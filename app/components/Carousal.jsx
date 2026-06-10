
"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    title: "travel, worldclass",
    subtitle: "adventurous",
    desc: "The real voyage of discovery consists not in seeking new landscapes, but in having new eyes.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98",
    title: "explore nature",
    subtitle: "beautiful",
    desc: "Travel opens your heart, broadens your mind, and fills your life with stories.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    title: "discover places",
    subtitle: "journey",
    desc: "Adventure is worthwhile when memories become your greatest treasure.",
  },
];

export default function Carousel() {
  const [current, setCurrent] = useState(0);

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Next Slide
  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  // Prev Slide
  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="max-[800px]:h-[50vh] relative w-full h-[80vh] overflow-hidden">

      {/* Slides */}
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateX(-${current * 100}vw)`,
        }}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            className="relative min-w-full h-screen"
          >
            {/* Background Image */}
            <img
              src={slide.image}
              alt="travel"
              className="w-full h-full object-cover"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/20"></div>

            {/* Text Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-5">

              <p className="text-yellow-400 text-4xl md:text-5xl italic mb-2">
                {slide.subtitle}
              </p>

              <h1 className="text-white text-5xl md:text-8xl font-serif font-semibold">
                {slide.title}
              </h1>

              <p className="text-white mt-5 max-w-2xl text-sm md:text-lg">
                {slide.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-10 -translate-y-1/2
        bg-white/20 hover:bg-white/40
        text-white text-4xl
        w-16 h-16 flex items-center justify-center
        transition duration-300"
      >
        ❮
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-10 -translate-y-1/2
        bg-white/20 hover:bg-white/40
        text-white text-4xl
        w-16 h-16 flex items-center justify-center
        transition duration-300"
      >
        ❯
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all ${current === index
              ? "bg-white scale-125"
              : "bg-white/50"
              }`}
          ></button>
        ))}
      </div>
    </div>
  );
}