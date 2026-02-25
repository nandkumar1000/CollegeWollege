import books from "../data/books.json";
import { useState } from "react";
import BookCard from "./BookCard";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import Pagination from "./Pagination";
import usePagination from "../hooks/usePagination";

export default function BookList() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = books.filter((book) =>
    (book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())) &&
    (category === "All" || book.category === category)
  );

  const { currentItems, totalPages, currentPage, setCurrentPage } =
    usePagination(filtered, 4);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">
        <SearchBar setSearch={setSearch} />
        <CategoryFilter setCategory={setCategory} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {currentItems.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </section>
  );
}