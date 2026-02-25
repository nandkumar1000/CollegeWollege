import { FaSearch } from "react-icons/fa";
import { useState } from "react";

export default function SearchBar({ setSearch }) {
  const [input, setInput] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setInput(value);
    setSearch(value);
  };

  const clearSearch = () => {
    setInput("");
    setSearch("");
  };

  return (
    <div className="w-full md:w-1/2 relative">
      <div className="flex items-center bg-white shadow-md rounded-lg overflow-hidden">
        

        <span className="px-3 text-gray-500">
          <FaSearch />
        </span>


        <input
          type="text"
          value={input}
          onChange={handleChange}
          placeholder="Search by title or author..."
          className="w-full py-2 px-2 outline-none"
        />


        {input && (
          <button
            onClick={clearSearch}
            className="px-3 text-red-500 font-semibold hover:text-red-700"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}