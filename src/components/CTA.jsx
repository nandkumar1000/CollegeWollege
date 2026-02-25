import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function CTA() {
  return (
    <section className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 text-white py-20 px-6 overflow-hidden">

      <div className="absolute -top-16 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

      <div className="relative max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
          Ready to Discover Your
          <span className="text-yellow-300"> Next Favorite Book?</span>
        </h2>

        <p className="text-lg md:text-xl text-indigo-100 mb-10">
          Explore thousands of curated titles across genres.
          Start your reading journey today and unlock endless knowledge.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-3 bg-white text-indigo-700 px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
        >
          Browse Now <FaArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}