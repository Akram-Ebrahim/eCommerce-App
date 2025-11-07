import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import { actGetPlacedOrders, resetOrderStatus } from "@store/orders/ordersSlice";
import type { TProduct } from "@types";

const useOrders = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState<TProduct[]>([]); 

  const dispatch = useAppDispatch();
  
  const { error, loading, orderList } = useAppSelector(state => state.orders);

  const viewDetailsHandler = (id: number) => {
    setShowModal(true);
    const productDetails = orderList.find((order) => order.id === id);
    setSelectedProducts(prev => [...prev,...productDetails?.items ?? []])
  }

  const closeModalHandler = () => {
    setShowModal(false);
    setSelectedProducts([]);
  }
  
  useEffect(() => {
    const promise = dispatch(actGetPlacedOrders());
    return () => {
      promise.abort(); // cancel loading if user leave the page
      dispatch(resetOrderStatus());
    }
  },[dispatch])

  return { 
    error,
    loading,
    showModal,
    orderList,
    selectedProducts,
    closeModalHandler,
    viewDetailsHandler
  }
};

export default useOrders;
