import { Link } from "react-router-dom";

export default function Categories() {
  const categories = [
    {
      name: "Hill Station",
      image:
        "https://www.tusktravel.com/blog/wp-content/uploads/2022/05/Hill-Stations-to-Visit-India-in-July.jpg",
      emoji: "🏔️",
    },
    {
      name: "Beach",
      image: "https://cdn.wallpapersafari.com/25/43/shVYSl.jpg",
      emoji: "🏖️",
    },
    {
      name: "Heritage",
      image:
        "https://t3.ftcdn.net/jpg/06/13/08/60/360_F_613086046_npmrUEwBaAUB9omeR3giXnBpuKz6M5nJ.jpg",
      emoji: "🏛️",
    },
    {
      name: "Spiritual",
      image:
        "https://substackcdn.com/image/fetch/$s_!zOn7!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0eb99121-76bf-4a1d-a203-c30713c51c8b_1024x1024.jpeg",
      emoji: "🛕",
    },
    {
      name: "Nature",
      image:
        "https://t3.ftcdn.net/jpg/08/35/01/32/360_F_835013294_8RpSNc3u6NJYv5VfweQyVZa8hF69hpuU.jpg",
      emoji: "🌲",
    },
    {
      name: "Wildlife",
      image:
        "https://static.vecteezy.com/system/resources/thumbnails/070/316/278/small/a-majestic-tiger-rests-on-a-rock-ledge-surrounded-by-lush-green-foliage-and-mossy-background-free-photo.jpg",
      emoji: "🐅",
    },
    {
      name: "Adventure",
      image: "https://images.unsplash.com/photo-1522163182402-834f871fd851",
      emoji: "🎢",
    },
    {
      name: "City",
      image:
        "https://t3.ftcdn.net/jpg/04/53/31/70/360_F_453317039_vgYyunvq6lALcAzte0pkE5Hz5gRGsPJr.jpg",
      emoji: "🏙️",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-800 text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-[6px] mb-4">
            Explore India
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Travel Categories
          </h1>

          <p className="text-gray-400 max-w-2xl mx-auto">
            Find destinations based on your travel interests.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={`/category/${encodeURIComponent(category.name)}`}
            >
              <div className="group overflow-hidden rounded-3xl bg-white/5 border border-white/10 hover:border-cyan-400/40 transition duration-500 hover:-translate-y-2">
                <div className="h-60 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />
                </div>

                <div className="p-6 text-center">
                  <div className="text-5xl mb-4">{category.emoji}</div>

                  <h2 className="text-2xl font-bold">{category.name}</h2>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
