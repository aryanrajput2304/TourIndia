import {
  FaHiking,
  FaPlaceOfWorship,
  FaTree,
  FaLandmark,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import { useEffect, useState } from "react";

export default function CategorySection() {
  const categories = [
    {
      name: "Adventure",
      icon: <FaHiking />,
      desc: "Mountain trekking & thrilling experiences",
      image: "https://images.unsplash.com/photo-1522163182402-834f871fd851",
    },
    {
      name: "Spiritual",
      icon: <FaPlaceOfWorship />,
      desc: "Ancient temples & peaceful journeys",
      image:
        "https://blogs.revv.co.in/blogs/wp-content/uploads/2020/09/Kedarnath.jpg",
    },
    {
      name: "Wildlife",
      icon: <FaTree />,
      desc: "Nature parks & jungle safari",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    },
    {
      name: "Heritage",
      icon: <FaLandmark />,
      desc: "Historic monuments & royal culture",
      image:
        "https://cdn1.wionews.com/prod/wion/images/2025/20250822/image-1755863873897.jpg",
    },
  ];

  // DUPLICATE FIRST SLIDE
  const slides = [...categories, categories[0]];

  const [current, setCurrent] = useState(0);
  const [transition, setTransition] = useState(true);

  // AUTO SLIDE
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => clearInterval(interval);
  }, [current]);

  // NEXT
  const nextSlide = () => {
    setCurrent((prev) => prev + 1);
  };

  // PREVIOUS
  const prevSlide = () => {
    if (current === 0) {
      setTransition(false);
      setCurrent(categories.length);

      setTimeout(() => {
        setTransition(true);
        setCurrent(categories.length - 1);
      }, 50);
    } else {
      setCurrent((prev) => prev - 1);
    }
  };

  // INFINITE LOOP FIX
  useEffect(() => {
    if (current === categories.length) {
      setTimeout(() => {
        setTransition(false);
        setCurrent(0);

        setTimeout(() => {
          setTransition(true);
        }, 50);
      }, 700);
    }
  }, [current]);

  return (
    <section className="py-24 bg-white text-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* HEADER */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-3">
            Incredible India
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">Explore Categories</h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Discover adventure, wildlife, spiritual and heritage destinations
            across India.
          </p>
        </div>

        {/* SLIDER */}
        <div className="relative overflow-hidden rounded-3xl">
          {/* SLIDES */}
          <div
            className={`flex ${
              transition ? "transition-transform duration-700" : ""
            }`}
            style={{
              transform: `translateX(-${current * 100}%)`,
            }}
          >
            {slides.map((cat, index) => (
              <div key={index} className="min-w-full relative h-[550px]">
                {/* IMAGE */}
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>

                {/* CONTENT */}
                <div className="absolute bottom-0 left-0 p-8 md:p-12 max-w-xl">
                  <div className="text-cyan-400 text-6xl mb-5">{cat.icon}</div>

                  <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    {cat.name}
                  </h3>

                  <p className="text-gray-300 text-lg leading-relaxed mb-6">
                    {cat.desc}
                  </p>

                  <button className="bg-cyan-500 hover:bg-cyan-600 transition px-8 py-4 rounded-2xl text-white font-semibold">
                    Explore Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* LEFT BUTTON */}
          <button
            onClick={prevSlide}
            className="absolute top-1/2 left-5 -translate-y-1/2 bg-black/50 hover:bg-cyan-500 transition w-14 h-14 rounded-full flex items-center justify-center text-white text-xl backdrop-blur-lg"
          >
            <FaChevronLeft />
          </button>

          {/* RIGHT BUTTON */}
          <button
            onClick={nextSlide}
            className="absolute top-1/2 right-5 -translate-y-1/2 bg-black/50 hover:bg-cyan-500 transition w-14 h-14 rounded-full flex items-center justify-center text-white text-xl backdrop-blur-lg"
          >
            <FaChevronRight />
          </button>

          {/* DOTS */}
          <div className="flex justify-center gap-3 mt-8">
            {categories.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-4 h-4 rounded-full transition ${
                  current % categories.length === index
                    ? "bg-cyan-500 scale-125"
                    : "bg-gray-300"
                }`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
