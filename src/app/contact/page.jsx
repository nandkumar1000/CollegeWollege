import { useState } from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { toast } from "react-toastify";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all fields");
      return;
    }

    toast.success("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="bg-gray-50">


      <section className="bg-indigo-600 text-white py-16 text-center px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Contact Us
        </h1>
        <p className="text-indigo-100 max-w-2xl mx-auto">
          Have questions or suggestions? We'd love to hear from you.
        </p>
      </section>


      <section className="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-12">


        <div className="bg-white p-8 rounded-xl shadow-md">
          <h2 className="text-2xl font-bold mb-6 text-indigo-600">
            Send Us a Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Message
              </label>
              <textarea
                rows="5"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>


        <div className="space-y-8">

          <div className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-md">
            <FaMapMarkerAlt className="text-indigo-600 text-2xl mt-1" />
            <div>
              <h3 className="font-semibold text-lg">Our Location</h3>
              <p className="text-gray-600">
                Jaipur, Rajasthan, India
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-md">
            <FaPhone className="text-indigo-600 text-2xl mt-1" />
            <div>
              <h3 className="font-semibold text-lg">Phone Number</h3>
              <p className="text-gray-600">
                +91 6367173271
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-md">
            <FaEnvelope className="text-indigo-600 text-2xl mt-1" />
            <div>
              <h3 className="font-semibold text-lg">Email Address</h3>
              <p className="text-gray-600">
                shivanandbansal9520@gmail.com
              </p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}