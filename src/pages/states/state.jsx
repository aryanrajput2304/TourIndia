import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaSearch } from "react-icons/fa";
import Database from "../../db";

export default function StatesPage() {
  const [states, setStates] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setStates(Database.states);
  }, []);

  const filteredStates = states.filter((state) =>
    state.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gray-800 text-white py-16 md:py-20 px-4 md:px-6 overflow-hidden">
      {/* TOP SECTION */}
      <div className="max-w-7xl mx-auto text-center mb-16 md:mb-20">
        <p className="uppercase tracking-[4px] md:tracking-[6px] text-cyan-400 mb-4 text-xs md:text-sm">
          Incredible India
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          Explore States
        </h1>

        <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed mb-10">
          Discover beautiful destinations, culture, nature, mountains, beaches
          and heritage places across India.
        </p>

        {/* SEARCH BAR */}
        <div className="max-w-2xl mx-auto relative">
          <input
            type="text"
            placeholder="Search states..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/10 border border-white/10 focus:border-cyan-400 outline-none rounded-2xl py-4 pl-14 pr-5 text-white placeholder-gray-400 backdrop-blur-lg"
          />

          <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-cyan-400 text-lg" />
        </div>
      </div>

      {/* STATES LIST */}
      <div className="max-w-7xl mx-auto space-y-10 md:space-y-14">
        {filteredStates.length > 0 ? (
          filteredStates.map((state, index) => (
            <Link
              key={state.id}
              to={`/state/${encodeURIComponent(state.name)}`}
              className="block"
            >
              <div
                className={`
                  group relative overflow-hidden rounded-[30px]
                  bg-white/5 border border-white/10
                  hover:border-cyan-400/40
                  transition duration-500
                  hover:-translate-y-2
                  flex flex-col lg:flex
                  ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}
                `}
              >
                {/* IMAGE */}
                <div className="w-full lg:w-1/2 h-[280px] sm:h-[350px] lg:h-auto overflow-hidden">
                  <img
                    src={state.image}
                    alt={state.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />
                </div>

                {/* CONTENT */}
                <div className="w-full lg:w-1/2 p-6 sm:p-8 md:p-10 flex flex-col justify-center bg-gradient-to-br from-cyan-500/10 to-white/5 backdrop-blur-xl">
                  <span className="text-cyan-400 uppercase tracking-[4px] text-xs sm:text-sm">
                    {state.type}
                  </span>

                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-4 mb-5 leading-tight">
                    {state.name}
                  </h2>

                  <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed mb-6">
                    Explore famous places like {state.places.join(", ")} and
                    experience the beauty, culture and adventure of {state.name}
                    .
                  </p>

                  {/* PLACES */}
                  <div className="flex flex-wrap gap-2 sm:gap-3 mb-8">
                    {state.places.map((place, i) => (
                      <span
                        key={i}
                        className="px-3 py-2 rounded-full bg-white/10 border border-white/10 text-xs sm:text-sm"
                      >
                        {place}
                      </span>
                    ))}
                  </div>

                  {/* BUTTON */}
                  <button className="flex items-center gap-3 w-fit bg-cyan-500 hover:bg-cyan-600 transition px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-semibold text-sm sm:text-lg">
                    Explore State
                    <FaArrowRight />
                  </button>
                </div>

                {/* GLOW */}
                <div className="absolute inset-0 rounded-[30px] border border-cyan-400/0 group-hover:border-cyan-400/30 transition duration-500 pointer-events-none"></div>
              </div>
            </Link>
          ))
        ) : (
          <div className="text-center text-gray-400 text-xl">
            No state found
          </div>
        )}
      </div>
    </div>
  );
}
