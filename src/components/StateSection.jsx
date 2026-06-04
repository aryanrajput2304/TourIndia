import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Database from "../db";

export default function StateSection() {
  const [states, setStates] = useState([]);

  useEffect(() => {
    setStates(Database.states);
  }, []);

  return (
    <section className="py-24 bg-white">
      <div className=" mx-auto px-6">
        {/* TITLE */}
        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Explore India
          </h2>

          <p className="text-gray-600 text-lg">
            Discover amazing states and union territories
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {states.map((state) => (
            <Link
              key={state.id}
              to={`/state/${encodeURIComponent(state.name)}`}
              className="group"
            >
              <div className="relative h-[450px] overflow-hidden rounded-3xl shadow-xl bg-white">
                {/* IMAGE */}
                <img
                  src={state.image}
                  alt={state.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

                {/* CONTENT */}
                <div className="absolute bottom-0 left-0 p-6 text-white">
                  <span className="text-cyan-400 text-sm font-medium">
                    {state.type}
                  </span>

                  <h3 className="text-2xl font-bold mt-1">{state.name}</h3>

                  <p className="text-sm text-gray-300 mt-2 leading-relaxed">
                    {state.places.slice(0, 3).join(", ")}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
