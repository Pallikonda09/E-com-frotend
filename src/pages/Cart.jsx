import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag, Tag, Truck, X, AlertCircle } from "lucide-react";

const CartPage = () => {
  const {
    cartItems,
    removeFromCart,
    updateCartItemQuantity,
    clearCart,
  } = useCart();

  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [appliedCode, setAppliedCode] = useState("");
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [promoError, setPromoError] = useState("");

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 1000 ? 0 : subtotal > 0 ? 50 : 0;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + shipping + tax - discount;

  const applyPromoCode = () => {
    const codes = {
      SAVE10: { discount: subtotal * 0.1, label: "10% OFF" },
      WELCOME20: { discount: subtotal * 0.2, label: "20% OFF" },
      FLAT100: { discount: 100, label: "₹100 OFF" },
    };
    const key = promoCode.toUpperCase();
    if (codes[key]) {
      setDiscount(codes[key].discount);
      setAppliedCode(key);
      setPromoError("");
      setPromoCode("");
    } else {
      setPromoError("Invalid promo code");
      setTimeout(() => setPromoError(""), 3000);
    }
  };

  const removePromo = () => {
    setDiscount(0);
    setAppliedCode("");
  };

  const handleQuantityChange = (id, change) => {
    const item = cartItems.find(i => i._id === id);
    const newQty = item.quantity + change;
    if (newQty > 0) {
      updateCartItemQuantity(id, newQty);
    }
  };

  const confirmClearCart = () => {
    clearCart();
    setShowClearConfirm(false);
    setDiscount(0);
    setAppliedCode("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8 gap-4">
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-2">
              Shopping Cart
            </h1>
            <p className="text-sm sm:text-base text-gray-600">
              {cartItems.length === 0 ? "Your cart is empty" : `${cartItems.length} item${cartItems.length !== 1 ? 's' : ''} in your cart`}
            </p>
          </div>
          {cartItems.length > 0 && (
            <button
              onClick={() => setShowClearConfirm(true)}
              className="flex items-center justify-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200 font-medium w-full sm:w-auto"
            >
              <Trash2 size={18} />
              Clear Cart
            </button>
          )}
        </div>

        {/* Clear Confirmation Modal */}
        {showClearConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 backdrop-blur-sm px-4">
            <div className="bg-white p-8 rounded-2xl max-w-md w-full shadow-2xl transform transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <AlertCircle className="text-red-600" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Clear Cart?</h3>
              </div>
              <p className="text-gray-600 mb-6 ml-15">
                This will remove all {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} from your cart. This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={confirmClearCart}
                  className="flex-1 bg-red-600 text-white py-3 px-4 rounded-xl hover:bg-red-700 font-semibold transition-colors duration-200"
                >
                  Yes, Clear Cart
                </button>
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="flex-1 bg-gray-100 text-gray-800 py-3 px-4 rounded-xl hover:bg-gray-200 font-semibold transition-colors duration-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Empty Cart State */}
        {cartItems.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="text-gray-400" size={48} />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Your cart is empty</h2>
            <p className="text-gray-600 mb-8 text-lg">Discover amazing products and start shopping!</p>
            <Link to="/shop" className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg shadow-blue-200">
              <ShoppingBag size={20} />
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="lg:flex lg:gap-8">
            {/* Cart Items */}
            <div className="lg:w-2/3">
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                {cartItems.map((item, index) => (
                  <div key={item._id} className={`p-4 sm:p-6 hover:bg-gray-50 transition-colors duration-200 ${index !== cartItems.length - 1 ? 'border-b border-gray-100' : ''}`}>
                    <div className="flex gap-3 sm:gap-6">
                      <div className="relative group flex-shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-20 h-20 sm:w-32 sm:h-32 object-cover rounded-lg sm:rounded-xl shadow-md group-hover:shadow-lg transition-shadow duration-200" 
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-sm sm:text-lg font-bold text-gray-900 pr-2 line-clamp-2">{item.name}</h3>
                          <button
                            onClick={() => removeFromCart(item._id)}
                            className="text-gray-400 hover:text-red-600 hover:bg-red-50 p-1.5 sm:p-2 rounded-lg transition-colors duration-200 flex-shrink-0"
                            title="Remove item"
                          >
                            <X size={18} className="sm:w-5 sm:h-5" />
                          </button>
                        </div>
                        
                        <p className="text-lg sm:text-xl font-semibold text-blue-600 mb-3 sm:mb-4">₹{item.price.toLocaleString()}</p>

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                          <div className="flex items-center gap-2 sm:gap-3 bg-gray-100 rounded-lg p-1 w-fit">
                            <button
                              onClick={() => handleQuantityChange(item._id, -1)}
                              disabled={item.quantity <= 1}
                              className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-lg hover:bg-white transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <Minus size={14} className="sm:w-4 sm:h-4 text-gray-700" />
                            </button>
                            <span className="w-8 sm:w-10 text-center font-semibold text-gray-900 text-sm sm:text-base">{item.quantity}</span>
                            <button
                              onClick={() => handleQuantityChange(item._id, 1)}
                              className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-lg hover:bg-white transition-colors duration-200"
                            >
                              <Plus size={14} className="sm:w-4 sm:h-4 text-gray-700" />
                            </button>
                          </div>

                          <div className="text-left sm:text-right">
                            <p className="text-xs sm:text-sm text-gray-500 mb-0.5 sm:mb-1">Subtotal</p>
                            <p className="text-lg sm:text-xl font-bold text-gray-900">
                              ₹{(item.price * item.quantity).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:w-1/3 mt-6 lg:mt-0">
              <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 lg:sticky lg:top-8">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Order Summary</h2>
                
                {/* Promo Code */}
                <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl">
                  <label className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-700 mb-2 sm:mb-3">
                    <Tag size={14} className="sm:w-4 sm:h-4" />
                    Have a promo code?
                  </label>
                  {!appliedCode ? (
                    <div className="space-y-2">
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={promoCode}
                          onChange={(e) => {
                            setPromoCode(e.target.value.toUpperCase());
                            setPromoError("");
                          }}
                          placeholder="ENTER CODE"
                          className="flex-1 px-3 sm:px-4 py-2 text-sm border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none font-medium uppercase"
                        />
                        <button
                          onClick={applyPromoCode}
                          disabled={!promoCode}
                          className="px-4 sm:px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm rounded-lg hover:from-blue-700 hover:to-blue-800 font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                        >
                          Apply
                        </button>
                      </div>
                      {promoError && (
                        <p className="text-xs text-red-600 font-medium">{promoError}</p>
                      )}
                      <p className="text-xs text-gray-600">
                        Try: <span className="font-semibold">SAVE10</span>, <span className="font-semibold">WELCOME20</span>, <span className="font-semibold">FLAT100</span>
                      </p>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between bg-green-100 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Tag size={14} className="sm:w-4 sm:h-4 text-green-600" />
                        <span className="font-bold text-green-800 text-sm sm:text-base">{appliedCode}</span>
                      </div>
                      <button
                        onClick={removePromo}
                        className="text-green-600 hover:text-green-800 font-medium text-xs sm:text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                  <div className="flex justify-between text-gray-700 text-sm sm:text-base">
                    <span>Subtotal</span>
                    <span className="font-semibold">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-700 text-sm sm:text-base">
                    <div className="flex items-center gap-2">
                      <Truck size={14} className="sm:w-4 sm:h-4" />
                      <span>Shipping</span>
                    </div>
                    <span className="font-semibold">
                      {shipping === 0 ? (
                        <span className="text-green-600">Free</span>
                      ) : (
                        `₹${shipping}`
                      )}
                    </span>
                  </div>
                  {subtotal > 0 && subtotal <= 1000 && (
                    <div className="text-xs text-blue-600 bg-blue-50 px-3 py-2 rounded-lg">
                      Add ₹{(1001 - subtotal).toLocaleString()} more for free shipping!
                    </div>
                  )}
                  <div className="flex justify-between text-gray-700 text-sm sm:text-base">
                    <span>Tax (18%)</span>
                    <span className="font-semibold">₹{tax.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600 font-semibold text-sm sm:text-base">
                      <span>Discount</span>
                      <span>-₹{discount.toLocaleString()}</span>
                    </div>
                  )}
                </div>

                {/* Total */}
                <div className="border-t-2 border-gray-200 pt-3 sm:pt-4 mb-4 sm:mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-base sm:text-lg font-semibold text-gray-700">Total</span>
                    <span className="text-2xl sm:text-3xl font-bold text-gray-900">₹{total.toLocaleString()}</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <Link to="/checkout">
                  <button className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 sm:py-4 rounded-xl hover:from-green-700 hover:to-green-800 font-bold text-base sm:text-lg transition-all duration-200 shadow-lg shadow-green-200 hover:shadow-xl mb-3 sm:mb-4">
                    Proceed to Checkout
                  </button>
                </Link>
                
                <Link to="/shop" className="block w-full text-center py-2.5 sm:py-3 text-blue-600 hover:text-blue-700 text-sm sm:text-base font-semibold hover:bg-blue-50 rounded-xl transition-colors duration-200">
                  Continue Shopping
                </Link>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="grid grid-cols-2 gap-3 text-xs text-gray-600">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Secure Payment</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Easy Returns</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};  

export default CartPage;