import { FaBookOpen, FaShippingFast, FaUsers, FaStar } from "react-icons/fa";

export default function About() {
  return (
    <div className="bg-gray-50">


      <section className="bg-indigo-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          About BookStore
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-indigo-100">
          Your trusted destination for discovering, exploring, and purchasing
          books across every genre imaginable.
        </p>
      </section>


      <section className="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold mb-4 text-indigo-600">
            Our Mission
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Our mission is to make reading accessible and enjoyable for everyone.
            We aim to connect readers with meaningful stories and knowledge that
            inspire growth and creativity.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4 text-indigo-600">
            Our Vision
          </h2>
          <p className="text-gray-600 leading-relaxed">
            We envision a world where books empower individuals, build communities,
            and spark lifelong learning experiences.
          </p>
        </div>
      </section>


      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-10 text-center">

          <div className="p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <FaBookOpen className="text-indigo-600 text-4xl mx-auto mb-4" />
            <h3 className="font-semibold text-lg mb-2">Wide Collection</h3>
            <p className="text-gray-600 text-sm">
              Thousands of books across various genres and authors.
            </p>
          </div>

          <div className="p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <FaShippingFast className="text-indigo-600 text-4xl mx-auto mb-4" />
            <h3 className="font-semibold text-lg mb-2">Fast Delivery</h3>
            <p className="text-gray-600 text-sm">
              Quick and reliable shipping to your doorstep.
            </p>
          </div>

          <div className="p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <FaUsers className="text-indigo-600 text-4xl mx-auto mb-4" />
            <h3 className="font-semibold text-lg mb-2">Community</h3>
            <p className="text-gray-600 text-sm">
              Join a growing community of passionate readers.
            </p>
          </div>

          <div className="p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <FaStar className="text-indigo-600 text-4xl mx-auto mb-4" />
            <h3 className="font-semibold text-lg mb-2">Top Rated</h3>
            <p className="text-gray-600 text-sm">
              Carefully curated best sellers and highly rated books.
            </p>
          </div>

        </div>
      </section>


      <section className="bg-indigo-50 py-16 px-6">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">

          <div>
            <h3 className="text-3xl font-bold text-indigo-600">10K+</h3>
            <p className="text-gray-600">Books Available</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-indigo-600">5K+</h3>
            <p className="text-gray-600">Happy Customers</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-indigo-600">100+</h3>
            <p className="text-gray-600">Authors Featured</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-indigo-600">4.8★</h3>
            <p className="text-gray-600">Average Rating</p>
          </div>

        </div>
      </section>


      <section className="bg-indigo-600 text-white py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Start Reading?
        </h2>
        <p className="mb-6 text-indigo-100">
          Explore our collection and discover your next favorite book.
        </p>
        <a
          href="/"
          className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Browse Books
        </a>
      </section>

    </div>
  );
}