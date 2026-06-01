import { useEffect, useState } from "react";

export default function Hero() {
  const images = [
    "https://images.pexels.com/photos/15031440/pexels-photo-15031440.jpeg",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    "https://images.pexels.com/photos/12750077/pexels-photo-12750077.jpeg?cs=srgb&dl=pexels-tauseefkhaliq-12750077.jpg&fm=jpg",
    "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2VyYWxhfGVufDB8fDB8fHww",
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const slider = setInterval(() => {
      setCurrentImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 6000);

    return () => clearInterval(slider);
  }, [images.length]); // Added images.length to dependency array as a best practice

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Images */}
      {images.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentImage ? "opacity-100 z-0" : "opacity-0"
          }`}
        >
          <div
            className={`w-full h-full bg-cover bg-center ${
              index === currentImage ? "animate-zoom" : ""
            }`}
            style={{
              backgroundImage: `url(${image})`,
            }}
          ></div>
        </div>
      ))}

      {/* FIXED: Dark Gradient Overlay to ensure text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70 z-10"></div>

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-5 select-none">
        {/* Added drop-shadow-md for extra separation from the background */}
        <h1 className="text-white text-5xl md:text-7xl font-bold leading-tight drop-shadow-md animate-bounce hover:animate-none ">
          Discover The Beauty <br />
          Of Incredible India
        </h1>

        <p className="text-gray-200 text-lg mt-6 max-w-2xl drop-shadow-sm">
          Explore adventure, heritage, wildlife, spiritual places, mountains,
          beaches and hidden gems across India.
        </p>
      </div>
    </section>
  );
}
