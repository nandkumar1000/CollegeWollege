import { useCart } from "../../context/CartContext";
import { FaTrash } from "react-icons/fa";

export default function Cart() {
  const { cart, removeFromCart, totalItems, totalPrice } = useCart();

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg">Your cart is empty 🛒</p>
        </div>
      ) : (
        <>
          <div className="space-y-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col md:flex-row items-center justify-between bg-white shadow-md rounded-lg p-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-28 object-cover rounded"
                  />

                  <div>
                    <h2 className="font-semibold">{item.title}</h2>
                    <p className="text-sm text-gray-500">
                      ₹{item.price} × {item.quantity}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700 mt-4 md:mt-0"
                >
                  <FaTrash size={18} />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-10 text-right">
            <p className="text-lg font-semibold">
              Total Items: {totalItems}
            </p>
            <p className="text-2xl font-bold text-indigo-600">
              Total Price: ₹{totalPrice}
            </p>
          </div>
        </>
      )}
    </div>
  );
}