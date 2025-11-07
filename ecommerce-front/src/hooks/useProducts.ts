import { useAppDispatch, useAppSelector } from "@store/hooks";
import { useEffect } from "react";
import { actGetProductsByCatPrefix, cleanUpProductsRecords } from "@store/products/productsSlice";
import { useParams } from "react-router-dom";

const useProducts = () => {
  const { prefix } = useParams();
  const dispatch = useAppDispatch();
  const { error, loading, records } = useAppSelector(state => state.products);
  const cartItems = useAppSelector(state => state.cart.items);
  const wishlistItems = useAppSelector(state => state.wishlist.productsId);
  const userAccessToken = useAppSelector(state => state.auth.accessToken);
  const productsFullInfo = records.map(el => ({
    ...el, 
    quantity: cartItems[el.id] || 0,
    isLiked: wishlistItems.includes(el.id),
    isAuthenticated: !!userAccessToken
  }));
  
  useEffect(() => {    
    // load products by category prefix (men/women/...)
    const promise = dispatch(actGetProductsByCatPrefix(prefix as string));
    // clean up the state after loading the products (to make streaming data)
    return () => {
      dispatch(cleanUpProductsRecords())
      promise.abort(); // cancel loading if user leave the page
    }
  },[dispatch, prefix])
  return {loading, error, productsFullInfo, prefix};
};

export default useProducts;
