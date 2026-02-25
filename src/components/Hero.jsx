import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 text-white overflow-hidden">


      <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-24 text-center">

        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
          Discover Your <span className="text-yellow-300">Next Favorite</span> Book
        </h1>

        <p className="text-lg md:text-xl text-indigo-100 max-w-2xl mx-auto mb-10">
          Explore a curated collection of bestselling books, timeless classics,
          and trending reads. Find stories that inspire, educate, and entertain.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/"
            className="bg-white text-indigo-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition flex items-center justify-center gap-2"
          >
            Browse Books <FaArrowRight size={14} />
          </Link>

          <Link
            to="/about"
            className="border border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-indigo-700 transition"
          >
            Learn More
          </Link>
        </div>

      </div>
    </section>
  );
}