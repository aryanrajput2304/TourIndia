import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaMapMarkerAlt, FaStar } from "react-icons/fa";
import Database from "../../db";

export default function StateDetails() {
  const { name } = useParams();

  const [state, setState] = useState(null);

  const [currentVideo, setCurrentVideo] = useState(0);

  useEffect(() => {
    const data = Database.statepage;

    const foundState = data.find(
      (state) =>
        state.name.toLowerCase() === decodeURIComponent(name).toLowerCase(),
    );

    setState(foundState);
  }, [name]);

  // AUTO CHANGE VIDEO
  useEffect(() => {
    if (!state?.videos) return;

    const interval = setInterval(() => {
      setCurrentVideo((prev) => (prev + 1) % state.videos.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [state]);

  // LOADING
  if (!state) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#020817] text-white text-3xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-gray-800 text-white min-h-screen overflow-hidden">
      {/* HERO SECTION */}
      <div className="relative h-screen overflow-hidden">
        {/* VIDEO */}
        <video
          key={currentVideo}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={state.videos[currentVideo]} type="video/mp4" />
        </video>

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* CONTENT */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-10">
          <p className="uppercase tracking-[6px] text-cyan-400 text-sm mb-4">
            Incredible India
          </p>

          <h1 className="text-5xl md:text-8xl font-extrabold mb-6 leading-tight">
            {state.name}
          </h1>

          <p className="text-gray-200 text-lg leading-relaxed max-w-2xl">
            {state.description}
          </p>
        </div>
      </div>

      {/* PLACES */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-[5px] mb-3">
            Top Destinations
          </p>

          <h2 className="text-5xl font-bold mb-4">Famous Places</h2>

          <p className="text-gray-400 text-lg">
            Discover the best places in {state.name}
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {state.places.map((place) => (
            <Link
              key={place.id}
              to={`/place/${encodeURIComponent(place.name)}`}
            >
              <div className="group rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-cyan-400/40 transition duration-500 hover:-translate-y-2 flex flex-col h-full">
                {/* IMAGE */}
                <div className="h-72 overflow-hidden">
                  <img
                    src={place.image}
                    alt={place.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="text-3xl text-white font-bold leading-tight">
                      {place.name}
                    </h3>

                    <div className="flex items-center gap-1 bg-cyan-500 px-3 py-1 rounded-full text-sm">
                      <FaStar />
                      {place.rating}
                    </div>
                  </div>

                  <p className="text-cyan-400 mb-3">{place.category}</p>

                  <div className="flex items-center gap-2 text-gray-400 mb-6">
                    <FaMapMarkerAlt className="text-cyan-400" />
                    <span>{place.location}</span>
                  </div>

                  <button className="w-full mt-auto bg-cyan-500 hover:bg-cyan-600 transition py-3 rounded-2xl font-semibold">
                    Explore Place
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
