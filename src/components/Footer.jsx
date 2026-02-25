import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaArrowRight,
  FaArrowUp
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert("Subscribed with: " + email);
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-gray-900 text-gray-300 pt-14 pb-6 mt-20 relative">
      <div className="max-w-7xl mx-auto px-4">


        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">


          <div>
            <h2 className="text-2xl font-bold text-white mb-4">BookStore</h2>
            <p className="text-sm leading-6 mb-6">
              Discover knowledge through our curated book collection.
              Stay updated with our latest arrivals and offers.
            </p>


            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-4 py-2 rounded-md text-white w-full"
              />
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-md text-white flex items-center justify-center gap-2 transition"
              >
                Subscribe <FaArrowRight size={12} />
              </button>
            </form>
          </div>


          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="flex items-center gap-2 hover:text-white transition">
                  <FaArrowRight size={10} /> Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="flex items-center gap-2 hover:text-white transition">
                  <FaArrowRight size={10} /> About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="flex items-center gap-2 hover:text-white transition">
                  <FaArrowRight size={10} /> Contact
                </Link>
              </li>
              <li>
                <Link to="/login" className="flex items-center gap-2 hover:text-white transition">
                  <FaArrowRight size={10} /> Login
                </Link>
              </li>
            </ul>
          </div>


          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Categories
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 hover:text-white cursor-pointer transition">
                <FaArrowRight size={10} /> Fiction
              </li>
              <li className="flex items-center gap-2 hover:text-white cursor-pointer transition">
                <FaArrowRight size={10} /> Non-Fiction
              </li>
              <li className="flex items-center gap-2 hover:text-white cursor-pointer transition">
                <FaArrowRight size={10} /> Programming
              </li>
              <li className="flex items-center gap-2 hover:text-white cursor-pointer transition">
                <FaArrowRight size={10} /> Self Development
              </li>
            </ul>
          </div>


          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Follow Us
            </h3>

            <div className="flex flex-wrap gap-4">
              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-indigo-600 transition"
              >
                <FaFacebookF />
              </a>
              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-indigo-600 transition"
              >
                <FaTwitter />
              </a>
              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-indigo-600 transition"
              >
                <FaInstagram />
              </a>
              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-indigo-600 transition"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-indigo-600 transition"
              >
                <FaYoutube />
              </a>
            </div>
          </div>

        </div>


        <div className="border-t border-gray-700 pt-6 text-center text-sm">
          <p>
            © {new Date().getFullYear()} BookStore. All rights reserved.
          </p>
        </div>

      </div>


      <button
        onClick={scrollToTop}
        className="absolute right-6 bottom-6 bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-full shadow-lg transition"
      >
        <FaArrowUp />
      </button>

    </footer>
  );
}