import { useCallback, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import { cartItemChangeQuantity, cartItemRemove, cleanUpCartProductsFullInfo } from "@store/cart/cartSlice";
import actGetProductsByItems from "@store/cart/actions/actGetProductsByItems";
import { resetOrderStatus } from "@store/orders/ordersSlice";

const useCart = () => {
  const dispatch = useAppDispatch();

  const { items, productsFullInfo, loading, error } = useAppSelector(state => state.cart);

  const userAccessToken = useAppSelector(state => state.auth.accessToken);
  
  // merge items quantity to productsFullInfo 
  const products = productsFullInfo.map(el => ({...el, quantity: items[el.id]}));

  const placeOrderStatus = useAppSelector(state => state.orders.loading)

  // useCallback will return a memoized version of the callback that only changes if one of the inputs has changed.
  const changeQuantityHandler = useCallback((id:number, quantity:number) => {
    dispatch(cartItemChangeQuantity({id,quantity}))
  },[dispatch]);
  
  const removeItemHandler = useCallback((id:number) => {
    dispatch(cartItemRemove(id));
  },[dispatch]);

  useEffect(() => {
    const promise = dispatch(actGetProductsByItems());
    return () => {
      promise.abort(); // cancel loading if user leave the page
      dispatch(cleanUpCartProductsFullInfo());
      dispatch(resetOrderStatus());
    }
  },[dispatch])

  return { 
    products, 
    loading, 
    error, 
    userAccessToken,
    placeOrderStatus,
    changeQuantityHandler, 
    removeItemHandler
  };
};

export default useCart;