import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

const Shop = ({ globalSearch = "" }) => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await axios.get(
          "https://e-com-backend-1z3s.onrender.com/api/products",
          { timeout: 15000 } // 15s timeout
        );
        if (isMounted) {
          setProducts(res.data);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          if (err.code === "ECONNABORTED") {
            setError("Request timed out. Backend may be waking up. Please retry.");
          } else if (err.code === "ERR_NETWORK") {
            setError("Network error. Backend might be sleeping. Please retry in 30s.");
          } else {
            setError(`Error: ${err.message}`);
          }
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProducts();
    return () => { isMounted = false; };
  }, [retryCount]);

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((item) => {
    const search = globalSearch.toLowerCase().trim();
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    if (!search) return matchesCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(search) ||
      item.brand.toLowerCase().includes(search) ||
      item.category.toLowerCase().includes(search) ||
      (item.description && item.description.toLowerCase().includes(search));
    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === "priceLow") return a.price - b.price;
    if (sortOption === "priceHigh") return b.price - a.price;
    if (sortOption === "ratingHigh") return b.rating - a.rating;
    return 0;
  });

  // ── Loading State ──────────────────────────────
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mb-4"></div>
        <p className="text-gray-500 dark:text-gray-300 text-lg">Loading products...</p>
        <p className="text-gray-400 text-sm mt-1">Backend may be waking up, please wait...</p>
      </div>
    );
  }

  // ── Error State ────────────────────────────────
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
          <p className="text-5xl mb-4">⚠️</p>
          <h2 className="text-xl font-bold text-red-500 mb-2">Failed to load products</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">{error}</p>
          <button
            onClick={() => setRetryCount((c) => c + 1)}
            className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700 transition"
          >
            🔄 Retry
          </button>
        </div>
      </div>
    );
  }

  // ── Main UI ────────────────────────────────────
  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-600 dark:text-white">
        Shop Products
      </h2>

      {globalSearch && (
        <div className="mb-4 p-2 bg-yellow-100 rounded text-center text-sm">
          Showing {filteredProducts.length} results for <strong>"{globalSearch}"</strong>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 max-w-5xl mx-auto">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full sm:w-1/3 px-4 py-2 rounded-lg border border-gray-300 dark:bg-slate-800 dark:text-white"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="w-full sm:w-1/3 px-4 py-2 rounded-lg border border-gray-300 dark:bg-slate-800 dark:text-white"
        >
          <option value="">Sort By</option>
          <option value="priceLow">Price: Low to High</option>
          <option value="priceHigh">Price: High to Low</option>
          <option value="ratingHigh">Rating: High to Low</option>
        </select>
      </div>

      {sortedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {sortedProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center mt-10">
          <p className="text-gray-500 text-lg">
            {globalSearch ? `No results for "${globalSearch}"` : "No products in this category."}
          </p>
        </div>
      )}
    </div>
  );
};

export default Shop;
