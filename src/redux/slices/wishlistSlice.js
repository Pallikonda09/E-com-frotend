import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    items: [],
  },
  reducers: {
    // ✅ Add only if not exists
    addToWishlist: (state, action) => {
      const exists = state.items.find(item => item._id === action.payload._id);
      if (!exists) {
        state.items.push(action.payload);
      }
    },

    // ✅ Remove by _id
    removeFromWishlist: (state, action) => {
      state.items = state.items.filter(item => item._id !== action.payload);
    },

    // ✅ Toggle: add if not exists, remove if exists
    toggleWishlist: (state, action) => {
      const exists = state.items.find(item => item._id === action.payload._id);
      if (exists) {
        state.items = state.items.filter(item => item._id !== action.payload._id);
      } else {
        state.items.push(action.payload);
      }
    },
  },
});

// ✅ Selector to get wishlist items
export const selectWishlistItems = state => state.wishlist.items;

// ✅ Action exports
export const {
  addToWishlist,
  removeFromWishlist,
  toggleWishlist,
} = wishlistSlice.actions;

// ✅ Reducer export
export default wishlistSlice.reducer;
