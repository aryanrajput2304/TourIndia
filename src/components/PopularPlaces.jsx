export default function PopularPlaces() {
  const places = [
    {
      name: "Taj Mahal",
      state: "Uttar Pradesh",
      rating: 4.9,
      tag: "Heritage",
      image:
        "https://assets.architecturaldigest.in/photos/68aee6b6c217baca2192039c/1:1/w_1080,h_1080,c_limit/Untitled%20design%20-%202025-08-27T163622.470.png",
    },
    {
      name: "Goa Beaches",
      state: "Goa",
      rating: 4.8,
      tag: "Beach",
      image:
        "https://www.godigit.com/content/dam/godigit/directportal/en/contenthm/tourist-places-in-goa.jpg",
    },
    {
      name: "Manali",
      state: "Himachal Pradesh",
      rating: 4.7,
      tag: "Adventure",
      image:
        "https://www.justahotels.com/wp-content/uploads/2023/10/Places-To-Visit-in-Manali.jpg",
    },
    {
      name: "Ajanta Caves",
      state: "Maharashtra",
      rating: 4.8,
      tag: "Heritage",
      image:
        "https://s7ap1.scene7.com/is/image/incredibleindia/ajanta-caves-chhatrapati-sambhaji-nagar-maharashtra-attr-hero-1?qlt=82&ts=1727010611256",
    },
  ];

  return (
    <section className="py-24 bg-gray-600 text-black">
      <div className="max-w-7xl mx-auto px-6">
        {/* HEADER */}
        <div className="text-center mb-14">
          <h2 className="text-5xl text-white font-bold">
            Popular Destinations
          </h2>
          <p className="text-gray-400 mt-3">
            Explore India’s most loved travel places
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {places.map((place, index) => (
            <div
              key={index}
              className="group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-cyan-500/20 transition duration-500 transform hover:-translate-y-2"
            >
              {/* IMAGE */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={place.image}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

                {/* DARK OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

                {/* RATING BADGE */}
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-sm px-3 py-1 rounded-full border border-white/10">
                  ⭐ {place.rating}
                </div>

                {/* TAG */}
                <div className="absolute top-3 left-3 bg-cyan-500/80 text-white text-xs px-3 py-1 rounded-full">
                  {place.tag}
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-5 bg-white">
                <h3 className="text-xl font-bold">{place.name}</h3>

                <p className="text-gray-400 text-sm mt-1">📍 {place.state}</p>

                {/* ACTION */}
                <div className="mt-4 flex items-center justify-between">
                  <button className="text-cyan-400 font-medium hover:underline">
                    View Details →
                  </button>

                  <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg text-sm transition">
                    Explore
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
