import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Shop from "./pages/Shop";
import CartPage from "./pages/Cart";
import WishlistPage from "./pages/WishlistPage";
import ProductDetail from "./pages/ProductDetail";
import CategoriesSection from "./components/CategoriesSection";
import { Toaster } from "react-hot-toast"; 
import { ShoppingCart, Heart } from "lucide-react";
import { useCart } from "./context/CartContext";
import Checkout from "./pages/CheckOut";
import OrderConfirmation from "./pages/OrderConfirmation";
import SignUp from "./pages/Signup";
import Login from "./pages/Signin";
import PrivateRoute from "./components/PrivateRoute";
import Dashboard from "./pages/Dashboard";
import PublicRoute from "./components/PublicRoute";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";

// ✅ Footer Component
import Footer from "./components/Footer";

function FloatingActions() {
  const { cartItems } = useCart();
  const navigate = useNavigate();
  
  const { user, token } = useSelector((state) => state.auth);
  // Add wishlist selector
  const { items: wishlistItems } = useSelector((state) => state.wishlist);

  const handleCartClick = (e) => {
    if (!user || !token) {
      e.preventDefault();
      toast.error("Please login to view your cart");
      navigate("/login");
      return;
    }
  };

  const handleWishlistClick = (e) => {
    if (!user || !token) {
      e.preventDefault();
      toast.error("Please login to view your wishlist");
      navigate("/login");
      return;
    }
  };

  if (!user || !token) return null;

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
      
      {/* Wishlist Button */}
      <Link 
        to="/wishlist" 
        onClick={handleWishlistClick}
        className="relative group"
      >
        <div className="relative">
          {/* Main Button */}
          <div className="w-14 h-14 bg-gradient-to-r from-pink-500 to-red-500 rounded-full shadow-2xl flex items-center justify-center transform transition-all duration-300 hover:scale-110 hover:shadow-pink-500/50 hover:shadow-2xl active:scale-95">
            <Heart 
              size={24} 
              className="text-white group-hover:fill-white transition-all duration-300" 
            />
          </div>
          
          {/* Badge */}
          {wishlistItems.length > 0 && (
            <div className="absolute -top-2 -right-2 w-7 h-7 bg-white rounded-full shadow-lg flex items-center justify-center border-2 border-pink-500 animate-bounce">
              <span className="text-xs font-bold text-pink-600">
                {wishlistItems.length > 9 ? '9+' : wishlistItems.length}
              </span>
            </div>
          )}

          {/* Pulse Effect */}
          <div className="absolute inset-0 bg-pink-500 rounded-full animate-ping opacity-20"></div>

          {/* Tooltip */}
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
            <div className="bg-gray-900 text-white text-sm px-3 py-2 rounded-lg shadow-xl">
              My Wishlist
              {wishlistItems.length > 0 && (
                <span className="ml-1 text-pink-400">({wishlistItems.length})</span>
              )}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full">
                <div className="border-8 border-transparent border-l-gray-900"></div>
              </div>
            </div>
          </div>
        </div>
      </Link>

      {/* Cart Button */}
      <Link 
        to="/cart" 
        onClick={handleCartClick}
        className="relative group"
      >
        <div className="relative">
          {/* Main Button */}
          <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full shadow-2xl flex items-center justify-center transform transition-all duration-300 hover:scale-110 hover:shadow-blue-500/50 hover:shadow-2xl active:scale-95">
            <ShoppingCart 
              size={24} 
              className="text-white transition-all duration-300" 
            />
          </div>
          
          {/* Badge */}
          {cartItems.length > 0 && (
            <div className="absolute -top-2 -right-2 w-7 h-7 bg-white rounded-full shadow-lg flex items-center justify-center border-2 border-blue-500 animate-bounce">
              <span className="text-xs font-bold text-blue-600">
                {cartItems.length > 9 ? '9+' : cartItems.length}
              </span>
            </div>
          )}

          {/* Pulse Effect */}
          <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-20"></div>

          {/* Tooltip */}
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
            <div className="bg-gray-900 text-white text-sm px-3 py-2 rounded-lg shadow-xl">
              My Cart
              {cartItems.length > 0 && (
                <span className="ml-1 text-blue-400">({cartItems.length})</span>
              )}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full">
                <div className="border-8 border-transparent border-l-gray-900"></div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

function App() {
  const [globalSearch, setGlobalSearch] = useState("");

  // Handler function to update global search state
  const handleSearchChange = (searchValue) => {
    console.log("App: Search changed to:", searchValue); // Debug log
    setGlobalSearch(searchValue);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* ✅ Fixed: Pass onSearchChange function instead of globalSearch and setGlobalSearch */}
        <Navbar onSearchChange={handleSearchChange} />
        <FloatingActions />
        <Toaster position="top-right" />

        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            {/* ✅ Pass globalSearch to Shop component */}
            <Route path="/shop" element={<Shop globalSearch={globalSearch} />} />
            <Route path="/product/:id" element={<ProductDetail />} />

            {/* ✅ Private Routes */}
            <Route path="/cart" element={<PrivateRoute><CartPage /></PrivateRoute>} />
            <Route path="/wishlist" element={<PrivateRoute><WishlistPage  /></PrivateRoute>} />
            <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
            <Route path="/order-confirmation" element={<PrivateRoute><OrderConfirmation /></PrivateRoute>} />
            <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
            <Route path="/categories" element={<CategoriesSection />} />

            {/* ✅ Public Routes */}
           <Route path="/signup" element={<PublicRoute><SignUp /></PublicRoute>} />          
            <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
         </Routes>
        
        </div>

        {/* ✅ Global Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;