import { memo, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "@store/hooks";
import { actLikeToggle } from "@store/wishlist/wishlistSlice";
import { addToCart } from "@store/cart/cartSlice";
import { addToast } from "@store/toasts/toastsSlice";
import ProductInfo from "../ProductInfo/ProductInfo";
import { Button, Modal, Spinner } from "react-bootstrap";
import Like from '@assets/svg/like.svg?react';
import LikeFilled from '@assets/svg/like-filled.svg?react';
import type { TProduct } from "@types";
import styles from "./styles.module.css";

const { maximumNotice, wishlistBtn } = styles;

// memo is used to skip re-rendering a component when its props unchanged
const Product = memo(({
  id, 
  title, 
  price, 
  image, 
  max , 
  quantity, 
  isLiked,
  isAuthenticated
}: TProduct) => {
  const dispatch = useAppDispatch();
  const [showModal, setShowModal] = useState(false);
  const [isBtnDisabled, setIsBtnDisabled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const currentRemainningQuantity = max - (quantity ?? 0);
  const quantityReachedToMax = currentRemainningQuantity <= 0 ? true : false;  
  const navigate = useNavigate();

  useEffect(() => {
    if(!isBtnDisabled) {
      return;
    }

    const debounce = setTimeout(() => {
      setIsBtnDisabled(false)
    }, 300);

    return () => clearTimeout(debounce);
  },[isBtnDisabled])

  const addToCartHandler = () => {
    dispatch(addToCart(id));
    dispatch(addToast({
      type: "success", 
      title:"Add to cart", 
      message: `${title} added to cart successfully`,
      onCloseToast: () => {console.log("fire");
      }
    }));
    if (currentRemainningQuantity - 1 === 0) {
      dispatch(
        addToast({
          type: "warning", 
          message: `You reached to max from item: ${title}`,
          delayAppearance: true
        })
      )
    }
    setIsBtnDisabled(true);
  }

  const likeToggleHandler = () => {
    if (isAuthenticated) {
      if (!isLoading) {
        setIsLoading(true);
        dispatch(actLikeToggle(id))
        .unwrap()
        .then(() => {
          setIsLoading(false);
          if (!isLiked) {
            dispatch(
              addToast({
                type: "success", 
                message: "Item added to your wishlist"
              })
            )
          } 
        })
        .catch(() => {
          setIsLoading(false);
          dispatch(
            addToast({
              type: "danger", 
              title: "Unable to add item",
              message: "There is an error to add item to wishlist"
            })
          )
        });
      }
    } else {
      setShowModal(true);
    }
  }
  return (
    <>
    <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Login Required</Modal.Title>
        </Modal.Header>
        <Modal.Body>You need to login first to add this item to your wishlist</Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={() => navigate('/login')}>
            Login
          </Button>
        </Modal.Footer>
      </Modal>
      <ProductInfo title={title} price={price} image={image}>
        <div className={wishlistBtn} onClick={likeToggleHandler}>
          {isLoading ? ( 
            <Spinner animation="border" size="sm" variant="primary"/>
          ) : ( 
            isLiked ? <LikeFilled /> : <Like />
          )}
        </div>
        <p className={maximumNotice}>{quantityReachedToMax ? "You Reached To The Limit" : `You Can Add : ${currentRemainningQuantity} Item(s)`}</p>
        <Button variant="info" style={{ color: "white", width: "100%" }} onClick={addToCartHandler} disabled={isBtnDisabled || quantityReachedToMax}>
          {isBtnDisabled ? <><Spinner animation="border" size="sm"/> Loading...</> : "Add To Cart"}
        </Button>
      </ProductInfo>
    </>
  );
});

export default Product;