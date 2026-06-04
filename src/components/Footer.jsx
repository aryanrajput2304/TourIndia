import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 to-black text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* TOP SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {/* BRAND */}
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Tour<span className="text-cyan-400">India</span>
            </h2>

            <p className="text-gray-400 text-sm leading-relaxed">
              Discover the beauty of India with curated travel experiences,
              heritage sites, adventure spots, and hidden gems across every
              state.
            </p>

            {/* SOCIAL */}
            <div className="flex gap-4 mt-6">
              <FaFacebookF className="hover:text-cyan-400 cursor-pointer transition" />
              <FaInstagram className="hover:text-cyan-400 cursor-pointer transition" />
              <FaTwitter className="hover:text-cyan-400 cursor-pointer transition" />
              <FaYoutube className="hover:text-cyan-400 cursor-pointer transition" />
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-cyan-400 cursor-pointer">Home</li>
              <li className="hover:text-cyan-400 cursor-pointer">States</li>
              <li className="hover:text-cyan-400 cursor-pointer">Explore</li>
              <li className="hover:text-cyan-400 cursor-pointer">Categories</li>
              <li className="hover:text-cyan-400 cursor-pointer">About</li>
            </ul>
          </div>

          {/* CATEGORIES */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-cyan-400 cursor-pointer">Adventure</li>
              <li className="hover:text-cyan-400 cursor-pointer">Spiritual</li>
              <li className="hover:text-cyan-400 cursor-pointer">Wildlife</li>
              <li className="hover:text-cyan-400 cursor-pointer">Heritage</li>
              <li className="hover:text-cyan-400 cursor-pointer">Beaches</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Contact</h3>

            <div className="space-y-3 text-gray-400 text-sm">
              <p className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-cyan-400" />
                Maharashtra, India
              </p>

              <p className="flex items-center gap-2">
                <FaPhone className="text-cyan-400" />
                +91 9579621911
              </p>

              <p className="flex items-center gap-2">
                <FaEnvelope className="text-cyan-400" />
                support@tourindia.com
              </p>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-800 mt-12 pt-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} TourIndia. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
