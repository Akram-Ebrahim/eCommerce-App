import styles from "./styles.module.css";
import ProductInfo from "../ProductInfo/ProductInfo";
import { Form, Button } from "react-bootstrap";
import type { TProduct } from "@types";
import { memo } from "react";

const { cartItem, cartItemSelection } = styles;

// this sign & called intersection to merge types
type CartItemProps = TProduct & { 
  changeQuantityHandler: (id:number, quantity:number) => void 
  removeItemHandler: (id:number) => void;
};

const CartItem = memo(({ id, title, price, image, max, quantity, changeQuantityHandler, removeItemHandler }: CartItemProps) => {
  const renderOption = Array(max).fill(0).map((_,idx) => {
    const quantity = ++idx;
    return <option key={quantity} value={quantity}>{quantity}</option>
  });
  
  const changeQuantity = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const quantitySelected = +event.target.value;
    changeQuantityHandler(id,quantitySelected)
  }
  return (
    <div className={cartItem}>
      <ProductInfo title={title} price={price} image={image} direction="column">
        <Button
          variant="secondary"
          style={{ color: "white", width: "100px" }}
          className="mt-auto"
          onClick={() => removeItemHandler(id)}
        >
          Remove
        </Button>
      </ProductInfo>

      <div className={cartItemSelection}>
        <span className="d-block mb-1">Quantity</span>
        <Form.Select value={quantity} onChange={changeQuantity}>
          {renderOption}
        </Form.Select>
      </div>
    </div>
  );
});

export default CartItem;