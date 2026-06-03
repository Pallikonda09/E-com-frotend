
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { toggleWishlist } from "../redux/slices/wishlistSlice";
import { useCart } from "../context/CartContext"; // Use Context for cart

import { Star, Heart, Truck, Shield, RefreshCw, ShoppingCart, Plus, Minus } from "lucide-react";
import toast from "react-hot-toast";

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  // Redux for wishlist and auth only
  const wishlist = useSelector((state) => state.wishlist.items);
  const { user } = useSelector((state) => state.auth);
  
  // Context API for cart
  const { cartItems, addToCart, updateCartItem, removeFromCart } = useCart();
  
  // Find if this product is in cart and get its quantity
  const cartItem = cartItems.find((item) => item.productId === id || item._id === id || item.id === id);
  const inCart = !!cartItem;
  const cartQuantity = cartItem?.quantity || 0;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  // Loading states for async operations
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isUpdatingCart, setIsUpdatingCart] = useState(false);
  const [isRemovingFromCart, setIsRemovingFromCart] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`https://e-com-backend-1z3s.onrender.com/api/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        setError("Product not found.");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const isInWishlist = wishlist.some((item) => item._id === id);

  const handleWishlist = () => {
    if (!user) {
      toast.error("Please login to add to wishlist.");
      return;
    }
    
    dispatch(toggleWishlist(product));
    
    if (!isInWishlist) {
      toast.success("Added to wishlist");
    } else {
      toast("Removed from wishlist", { icon: "💔" });
    }
  };

  const handleAddToCart = () => {
    if (!user) {
      toast.error("Please log in to add items to cart");
      return;
    }

    if (product.stock <= 0) {
      toast.error("Product is out of stock");
      return;
    }

    setIsAddingToCart(true);
    try {
      addToCart(product); // Context API method
      toast.success("Added to cart");
    } catch (error) {
      toast.error(error?.message || "Failed to add to cart");
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleUpdateQuantity = (newQuantity) => {
    if (!user) {
      toast.error("Please log in to update cart");
      return;
    }

    if (newQuantity <= 0) {
      handleRemoveFromCart();
      return;
    }

    if (newQuantity > product.stock) {
      toast.error(`Only ${product.stock} items available in stock`);
      return;
    }

    setIsUpdatingCart(true);
    try {
      updateCartItem(product._id, newQuantity); // Context API method
      toast.success("Cart updated");
    } catch (error) {
      toast.error(error?.message || "Failed to update cart");
    } finally {
      setIsUpdatingCart(false);
    }
  };

  const handleRemoveFromCart = () => {
    if (!user) {
      toast.error("Please log in to remove items from cart");
      return;
    }

    setIsRemovingFromCart(true);
    try {
      removeFromCart(product._id); // Context API method
      toast.success("Removed from cart");
    } catch (error) {
      toast.error(error?.message || "Failed to remove from cart");
    } finally {
      setIsRemovingFromCart(false);
    }
  };

  const increaseQuantity = () => {
    handleUpdateQuantity(cartQuantity + 1);
  };

  const decreaseQuantity = () => {
    handleUpdateQuantity(cartQuantity - 1);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-xl font-medium text-slate-600">Loading product...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center p-8 bg-white rounded-2xl shadow-xl border border-red-100">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-red-500 text-2xl">⚠</span>
          </div>
          <h2 className="text-2xl font-bold text-red-600 mb-2">Oops!</h2>
          <p className="text-red-500 text-lg">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Product Image Section */}
          <div className="relative group">
            <div className="aspect-square bg-white rounded-3xl shadow-2xl p-8 overflow-hidden border border-slate-200/50">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
          </div>

          {/* Product Info Section */}
          <div className="flex flex-col space-y-8">
            {/* Header */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-semibold rounded-full uppercase tracking-wider">
                  {product.category}
                </span>
                <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full">
                  {product.brand}
                </span>
              </div>
              
              <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={`${
                        i < Math.floor(product.rating || 4.2)
                          ? "text-amber-400 fill-amber-400"
                          : "text-slate-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-lg font-semibold text-slate-700">
                  {product.rating || 4.2}
                </span>
                <span className="text-slate-500">
                  ({product.numReviews || 88} reviews)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200/50">
              <div className="flex items-baseline space-x-2">
                <span className="text-4xl font-bold text-green-600">₹{product.price}</span>
                <span className="text-slate-500 line-through text-xl">₹{Math.round(product.price * 1.2)}</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 text-sm font-semibold rounded-lg">
                  17% OFF
                </span>
              </div>
              <p className="text-green-600 text-sm mt-1 font-medium">Inclusive of all taxes</p>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-slate-900">About this product</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                {product.description}
              </p>
            </div>

            {/* Stock Status */}
            <div className={`flex items-center space-x-2 p-4 rounded-xl ${
              product.stock > 0 
                ? "bg-green-50 border border-green-200" 
                : "bg-red-50 border border-red-200"
            }`}>
              <div className={`w-3 h-3 rounded-full ${
                product.stock > 0 ? "bg-green-500" : "bg-red-500"
              }`}></div>
              <span className={`font-semibold ${
                product.stock > 0 ? "text-green-700" : "text-red-700"
              }`}>
                {product.stock > 0 ? "In Stock" : "Out of Stock"}
              </span>
              {product.stock > 0 && (
                <span className="text-green-600 text-sm">• Ready to ship ({product.stock} available)</span>
              )}
            </div>

            {/* Cart and Wishlist Actions */}
            <div className="space-y-4">
              {/* Cart Controls */}
              {product.stock > 0 && (
                <div className="space-y-3">
                  {!inCart ? (
                    // Add to Cart Button
                    <button
                      onClick={handleAddToCart}
                      disabled={isAddingToCart || !user}
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-500 text-white py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
                    >
                      {isAddingToCart ? (
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                      ) : (
                        <ShoppingCart className="w-5 h-5" />
                      )}
                      {isAddingToCart ? "Adding to Cart..." : "Add to Cart"}
                    </button>
                  ) : (
                    // Quantity Controls
                    <div className="bg-white rounded-xl p-4 border-2 border-blue-200 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-semibold text-slate-900">Quantity:</span>
                        <div className="flex items-center space-x-4">
                          <button
                            onClick={decreaseQuantity}
                            disabled={isUpdatingCart || isRemovingFromCart}
                            className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition"
                          >
                            <Minus className="w-4 h-4 text-slate-600" />
                          </button>
                          
                          <div className="flex items-center gap-2 min-w-[60px] justify-center">
                            {(isUpdatingCart || isRemovingFromCart) && (
                              <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent"></div>
                            )}
                            <span className="text-xl font-bold text-slate-900">
                              {cartQuantity}
                            </span>
                          </div>
                          
                          <button
                            onClick={increaseQuantity}
                            disabled={isUpdatingCart || cartQuantity >= product.stock}
                            className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition"
                          >
                            <Plus className="w-4 h-4 text-slate-600" />
                          </button>
                        </div>
                      </div>
                      
                      {/* Remove from Cart Button */}
                      <button
                        onClick={handleRemoveFromCart}
                        disabled={isRemovingFromCart}
                        className="w-full mt-3 bg-red-50 hover:bg-red-100 text-red-600 py-2 px-4 rounded-lg font-medium transition border border-red-200"
                      >
                        {isRemovingFromCart ? "Removing..." : "Remove from Cart"}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Wishlist Button */}
              <button
                onClick={handleWishlist}
                disabled={!user}
                className={`w-full flex items-center justify-center space-x-3 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${
                  isInWishlist
                    ? "bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700"
                    : "bg-gradient-to-r from-slate-600 to-slate-700 text-white hover:from-slate-700 hover:to-slate-800"
                }`}
              >
                <Heart 
                  size={22} 
                  className={isInWishlist ? "fill-white text-white" : "text-white"} 
                />
                <span>
                  {isInWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
                </span>
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-200">
              <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-xl">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Truck size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">Free Delivery</p>
                  <p className="text-slate-600 text-xs">On orders above ₹499</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-xl">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Shield size={20} className="text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">Warranty</p>
                  <p className="text-slate-600 text-xs">1 year manufacturer</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-purple-50 rounded-xl">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <RefreshCw size={20} className="text-purple-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">Easy Returns</p>
                  <p className="text-slate-600 text-xs">30 days return policy</p>
                </div>
              </div>
            </div>

            {/* Login Notice */}
            {!user && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-amber-600 text-sm">!</span>
                  </div>
                  <div>
                    <p className="text-amber-800 font-medium">Login Required</p>
                    <p className="text-amber-700 text-sm">
                      Please log in to add items to your cart and wishlist.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;