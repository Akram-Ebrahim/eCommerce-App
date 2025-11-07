import { useState } from 'react';
import { useAppDispatch } from '@store/hooks';
import type { TProduct } from '@types';
import styles from './styles.module.css';
import { Button, Modal, Spinner } from 'react-bootstrap';
import { actPlaceOrder } from '@store/orders/ordersSlice';
import { clearCartAfterPlaceOrder } from '@store/cart/cartSlice';

type CartSubtotalPriceProps = {
  products: TProduct[];
  userAccessToken: string | null;
};

const CartSubtotalPrice = ({ products, userAccessToken }: CartSubtotalPriceProps) => {
  const dispatch = useAppDispatch();

  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const totalPrice = products.reduce((acc, product) => {
    const price = product.price;
    const quantity = product.quantity ?? 1;
    return acc + (price * quantity);
  }, 0)

  const modelHandler = () => {
    setShowModal(!showModal);
    // if error and user close modal, reset error
    setError(false);
  }

  const placeOrderHandler = () => {
    setLoading(true);

    dispatch(actPlaceOrder(totalPrice))
    .unwrap()
    .then(() => {
      dispatch(clearCartAfterPlaceOrder());
      setShowModal(false);
    })
    .catch((error) => {
      setError(error)
    })
    .finally(() => {
      setLoading(false);
    })
  }
  
  return (
    <>
    <Modal show={showModal} onHide={modelHandler} backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>Placing Order</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        Are you sure to complete the payment with subtotal: {totalPrice.toFixed(2)} EGP
        {!loading && error && (
          <p style={{ color: "#DC3545", marginTop: "10px" }}>{error}</p>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={modelHandler}>
          Close
        </Button>
        <Button variant="info" style={{color: "white"}} onClick={placeOrderHandler}>
          {loading ? (
            <>
            <Spinner animation='border' size='sm' />
            Loading ...
            </>
          ) : (
            "Confirm"
          )}
        </Button>
      </Modal.Footer>
    </Modal>
    <div className={styles.container}>
      <span>Subtotal:</span>
      <span>{totalPrice.toFixed(2)}</span>
    </div>
    { userAccessToken && (
      <div className={styles.container}>
      <span></span>
      <span>
        <Button variant='info' style={{color: "white"}} onClick={modelHandler}>Place Orders</Button>
      </span>
    </div>
    )}
    </>
  )
};

export default CartSubtotalPrice;
