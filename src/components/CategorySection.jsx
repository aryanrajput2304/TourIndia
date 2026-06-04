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

  // Duplicate data for smooth infinite sliding
  const slides = [...categories, ...categories];

  const [current, setCurrent] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(3);

  // Responsive cards count
  useEffect(() => {
    const updateCards = () => {
      if (window.innerWidth < 640) {
        setCardsToShow(1);
      } else if (window.innerWidth < 1024) {
        setCardsToShow(2);
      } else {
        setCardsToShow(3);
      }
    };

    updateCards();
    window.addEventListener("resize", updateCards);

    return () => window.removeEventListener("resize", updateCards);
  }, []);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev >= categories.length ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? categories.length - 1 : prev - 1));
  };

  return (
    <section className="py-16 md:py-24 bg-white text-black overflow-hidden">
      <div className="mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <p className="text-cyan-500 uppercase tracking-[4px] text-xs md:text-sm mb-3">
            Incredible India
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Explore Categories
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-sm md:text-base">
            Discover adventure, wildlife, spiritual and heritage destinations
            across India.
          </p>
        </div>

        {/* Slider */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${current * (100 / cardsToShow)}%)`,
              }}
            >
              {slides.map((cat, index) => (
                <div
                  key={index}
                  className="min-w-full sm:min-w-[50%] lg:min-w-[33.333%] px-2 md:px-3"
                >
                  <div className="relative h-[320px] sm:h-[400px] lg:h-[450px] rounded-3xl overflow-hidden shadow-lg group">
                    {/* Image */}
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 p-4 md:p-6">
                      <div className="text-cyan-400 text-3xl md:text-4xl mb-3">
                        {cat.icon}
                      </div>

                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                        {cat.name}
                      </h3>

                      <p className="text-gray-300 text-sm md:text-base">
                        {cat.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
