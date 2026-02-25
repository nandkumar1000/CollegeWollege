import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";

export default function BookCard({ book }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white shadow-lg rounded-xl p-4 hover:scale-105 transition">
      <img src={book.image} alt={book.title} className="h-48 w-full object-cover rounded" />
      <h3 className="font-bold mt-3">{book.title}</h3>
      <p className="text-sm text-gray-500">{book.author}</p>
      <p className="text-indigo-600 font-semibold">₹{book.price}</p>
      <p> {book.rating}</p>

      <button
        onClick={() => {
          addToCart(book);
          toast.success("Added to cart!");
        }}
        className="mt-3 w-full bg-indigo-600 text-white py-2 rounded-lg"
      >
        Add to Cart
      </button>
    </div>
  );
}