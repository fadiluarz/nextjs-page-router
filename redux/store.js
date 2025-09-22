import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/redux/reducers/cart/cartSlice.js";
import productsReducer from "./reducers/products/productSlice.jsx";
import wishlistReducer from "./reducers/wishlist/wishlistSlice.jsx";
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productsReducer,
    wishlist: wishlistReducer,
  },
});
