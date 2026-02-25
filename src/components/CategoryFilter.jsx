import { useMemo } from "react";
import { FaFilter } from "react-icons/fa";
import books from "../data/books.json";

export default function CategoryFilter({ setCategory }) {

  const categories = useMemo(() => {
    const unique = [...new Set(books.map((book) => book.category))];
    return ["All", ...unique];
  }, []);

  return (
    <div className="w-full md:w-1/4">
      <div className="flex items-center bg-white shadow-md rounded-lg overflow-hidden">


        <span className="px-3 text-gray-500">
          <FaFilter />
        </span>


        <select
          onChange={(e) => setCategory(e.target.value)}
          className="w-full py-2 px-2 outline-none bg-transparent cursor-pointer"
        >
          {categories.map((category, index) => (
            <option key={index} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}