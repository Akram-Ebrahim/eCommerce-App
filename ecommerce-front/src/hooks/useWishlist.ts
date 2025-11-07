import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import { actGetWishlist, cleanUpWishlistProductsFullInfo } from "@store/wishlist/wishlistSlice";

const useWishlist = () => {
  const dispatch = useAppDispatch();
  const { error, loading, productsFullInfo } = useAppSelector(state => state.wishlist);
  const cartItems = useAppSelector(state => state.cart.items);
  const records = productsFullInfo.map(el => ({
    ...el, 
    quantity: cartItems[el.id] || 0,
    isLiked: true,
    isAuthenticated: true
  }));
  useEffect(() => {
    const promise = dispatch(actGetWishlist("productsFullInfo"));
    return () => {
      dispatch(cleanUpWishlistProductsFullInfo())
      promise.abort() // cancel loading if user leave the page
    }
  }, [dispatch])
  return { records, loading, error };
};

export default useWishlist;
