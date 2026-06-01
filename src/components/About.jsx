export default function About() {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen">
      {/* HERO SECTION */}
      <div className="relative h-[60vh] flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">About Us</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-200">
            Discover India’s beauty through curated travel experiences, hidden
            gems, and iconic destinations.
          </p>
        </div>
      </div>

      {/* WHO WE ARE */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <img
          src="https://images.unsplash.com/photo-1528127269322-539801943592"
          alt="travel"
          className="rounded-2xl shadow-xl hover:scale-105 transition duration-500"
        />

        <div>
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Who We Are</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            We are a passionate travel platform dedicated to showcasing the most
            beautiful destinations across India. From historical wonders to
            scenic landscapes, we help travelers explore, plan, and enjoy
            unforgettable journeys.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Our goal is to make travel simple, inspiring, and accessible for
            everyone by bringing detailed information, images, and experiences
            in one place.
          </p>
        </div>
      </div>

      {/* FEATURES */}
      <div className="bg-white py-16">
        <h2 className="text-center text-3xl font-bold mb-10 text-gray-800">
          Why Choose Us
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
          {[
            {
              title: "Curated Destinations",
              desc: "Handpicked travel spots from across India with detailed insights.",
            },
            {
              title: "User Friendly",
              desc: "Simple and smooth interface for easy browsing and exploration.",
            },
            {
              title: "Travel Inspiration",
              desc: "Discover hidden gems and plan your next unforgettable journey.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl shadow-md hover:shadow-xl transition bg-gradient-to-b from-blue-50 to-white"
            >
              <h3 className="text-xl font-semibold mb-2 text-blue-700">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* STATS */}
      <div className="bg-blue-600 text-white py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 text-center gap-8">
          <div>
            <h2 className="text-4xl font-bold">100+</h2>
            <p className="mt-2">Destinations Covered</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold">50K+</h2>
            <p className="mt-2">Travel Enthusiasts</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold">4.8★</h2>
            <p className="mt-2">User Rating</p>
          </div>
        </div>
      </div>

      {/* FOOTER NOTE */}
      <div className="text-center py-12 text-gray-600">
        <p className="text-lg font-medium">
          “Travel is the only thing you buy that makes you richer.”
        </p>
      </div>
    </div>
  );
}
