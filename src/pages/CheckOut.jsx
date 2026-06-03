

import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext"; // Add this import

const Checkout = () => {
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    address: "",
    card: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.address || !form.card) {
      alert("Please fill all fields.");
      return;
    }

    clearCart();
    navigate("/order-confirmation", { 
      state: { name: form.name, total: getTotalPrice() } 
    });
  };

  // Handle empty cart
  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-slate-900 rounded shadow text-center">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
          Your cart is empty
        </h2>
        <button
          onClick={() => navigate("/products")}
          className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-slate-900 rounded shadow">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
        Checkout
      </h2>

      {/* Cart Summary */}
      <div className="mb-6 text-gray-800 dark:text-gray-200">
        <h3 className="text-xl font-semibold mb-2">Order Summary:</h3>
        {cartItems.map((item) => (
          <div key={item.id} className="flex justify-between mb-2">
            <span>{item.name} × {item.quantity}</span>
            <span>₹{(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <hr className="my-2 border-gray-300 dark:border-gray-700" />
        <div className="text-lg font-semibold flex justify-between">
          <span>Total:</span>
          <span>₹{getTotalPrice().toFixed(2)}</span>
        </div>
      </div>

      {/* Billing Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          className="w-full p-2 border rounded bg-white dark:bg-slate-800 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600 placeholder-gray-500 dark:placeholder-gray-400"
          onChange={handleChange}
        />
        <input
          type="text"
          name="address"
          placeholder="Shipping Address"
          value={form.address}
          className="w-full p-2 border rounded bg-white dark:bg-slate-800 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600 placeholder-gray-500 dark:placeholder-gray-400"
          onChange={handleChange}
        />
        <input
          type="text"
          name="card"
          placeholder="Card Number (dummy)"
          value={form.card}
          className="w-full p-2 border rounded bg-white dark:bg-slate-800 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600 placeholder-gray-500 dark:placeholder-gray-400"
          onChange={handleChange}
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700"
        >
          Place Order
        </button>
      </form>
    </div>
  );
};

export default Checkout;