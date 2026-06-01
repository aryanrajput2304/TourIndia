import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Database from "../../db";

import {
  FaMapMarkerAlt,
  FaStar,
  FaClock,
  FaRupeeSign,
  FaArrowRight,
} from "react-icons/fa";

export default function PlaceDetails() {
  const { name } = useParams();
  const [place, setPlace] = useState(null);

  useEffect(() => {
    let found = null;

    Database.statepage.forEach((state) => {
      const match = state.places.find(
        (p) => p.name.toLowerCase() === decodeURIComponent(name).toLowerCase(),
      );

      if (match) {
        found = match;
      }
    });

    setPlace(found);
  }, [name]);

  if (!place) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#020817] text-white text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-gray-800 text-white min-h-screen overflow-hidden">
      <section className="relative min-h-screen flex items-center px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={place.image}
            alt={place.name}
            className="w-full h-full object-cover scale-105"
          />

          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 blur-[140px] rounded-full" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-500/20 blur-[150px] rounded-full" />

        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-cyan-400 uppercase tracking-[6px] text-sm mb-5">
              Explore Destination
            </p>

            <h1 className="text-6xl md:text-7xl font-black leading-[0.95] mb-6">
              {place.name}
            </h1>

            <p className="text-gray-300 text-lg max-w-xl mb-8 leading-relaxed">
              {place.about}
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <div className="px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-xl flex items-center gap-2">
                <FaMapMarkerAlt className="text-cyan-400" />
                {place.location}
              </div>

              <div className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/20 flex items-center gap-2">
                <FaStar className="text-yellow-400" />
                {place.rating}
              </div>
            </div>

            <div className="flex gap-4 flex-wrap">
              <Link
                to={place.map}
                target="_blank"
                rel="noreferrer"
                className="px-7 py-4 rounded-2xl bg-white text-black border border-white hover:bg-white/20 hover:text-black transition"
              >
                View Map
              </Link>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="rounded-[40px] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl">
              <img
                src={place.image}
                alt={place.name}
                className="h-[520px] w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[85%] bg-[#0b1220]/80 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-xl">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-gray-400 text-sm">Best Time</p>
                  <div className="flex items-center gap-2 mt-1 font-semibold">
                    <FaClock className="text-cyan-400" />
                    {place.bestTime}
                  </div>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Budget</p>
                  <div className="flex items-center gap-2 mt-1 font-semibold">
                    <FaRupeeSign className="text-cyan-400" />
                    {place.price}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="h-28 bg-gradient-to-b from-[#020817] to-transparent" />

      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-cyan-400 tracking-[6px] uppercase text-sm">
            Experience
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Why {place.name} Stands Out
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {place.highlights?.map((item, i) => (
            <div
              key={i}
              className="group p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-cyan-400/40 hover:-translate-y-2 transition"
            >
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 flex items-center justify-center mb-5 group-hover:scale-110 transition">
                ✨
              </div>

              <h3 className="text-xl font-bold mb-2">{item}</h3>

              <p className="text-gray-400 text-sm">
                Experience the best of {item.toLowerCase()} in {place.name}.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-32">
        <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-white/10 rounded-[40px] p-10 md:p-16 backdrop-blur-2xl">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-cyan-400 uppercase tracking-[6px] text-sm">
                Famous For
              </p>

              <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
                Discover {place.name}
              </h2>

              <p className="text-gray-300 mb-8">
                Explore culture, food, heritage and unforgettable experiences.
              </p>

              <div className="space-y-4">
                {place.famousFor?.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/30 transition"
                  >
                    <div className="w-10 h-10 rounded-xl bg-cyan-500 flex items-center justify-center">
                      <FaArrowRight />
                    </div>

                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img
                src={place.image}
                alt={place.name}
                className="rounded-[35px] h-[560px] w-full object-cover"
              />

              <div className="absolute inset-0 rounded-[35px] bg-gradient-to-t from-black/70 to-transparent" />

              <div className="absolute bottom-8 left-8">
                <h3 className="text-3xl font-bold">{place.name}</h3>
                <p className="text-gray-300">Top Travel Destination</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
