import { Heading } from "@components/common";
import { CartItemList, CartSubtotalPrice } from "@components/ecommerce";
import { Loading } from "@components/feedback";
import useCart from "@hooks/useCart";
import { LottieHandler } from "@components/feedback";

const Cart = () => {
  const { 
    products, 
    loading, 
    error, 
    userAccessToken,
    placeOrderStatus,
    changeQuantityHandler, 
    removeItemHandler
  } = useCart();

  return (
  <>
    <Heading title="Cart" />
    <Loading status={loading} error={error} type="cart">
        {products.length ? (
          <>
          <CartItemList 
            products={products} 
            changeQuantityHandler={changeQuantityHandler}
            removeItemHandler={removeItemHandler}
          />
          <CartSubtotalPrice products={products} userAccessToken={userAccessToken} />
          </>
        ) : placeOrderStatus === "fulfilled" ? (
          <LottieHandler type="success" message="Your order has been placed successfully" />
        ) : (
          <LottieHandler type="empty" message="Your cart is empty" />
        )}
    </Loading>
  </>
  );
};

export default Cart;
