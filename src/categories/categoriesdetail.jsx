import { useParams, Link } from "react-router-dom";
import Database from "../db";

export default function CategoryDetails() {
  const { category } = useParams();

  const places = Database.statepage.flatMap((state) =>
    state.places.filter(
      (place) =>
        place.category.toLowerCase() ===
        decodeURIComponent(category).toLowerCase(),
    ),
  );

  return (
    <div className="min-h-screen bg-gray-800 text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-16">{category}</h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {places.map((place) => (
            <Link
              key={place.id}
              to={`/place/${encodeURIComponent(place.name)}`}
            >
              <div className="rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-cyan-400 transition">
                <img
                  src={place.image}
                  alt={place.name}
                  className="h-72 w-full object-cover"
                />

                <div className="p-5">
                  <h2 className="text-2xl font-bold mb-2">{place.name}</h2>

                  <p className="text-cyan-400">{place.location}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
