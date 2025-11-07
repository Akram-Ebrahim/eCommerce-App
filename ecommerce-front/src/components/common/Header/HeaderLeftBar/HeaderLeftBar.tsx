import WishlistIcon from '@assets/svg/wishlist.svg?react';
import CartIcon from '@assets/svg/cart.svg?react';
import HeaderCounter from '../HeaderCounter/HeaderCounter';
import styles from './styles.module.css'
import { useAppSelector } from '@store/hooks';
import { getCartTotalQuantitySelector } from '@store/cart/selectors';
const { headerLeftBar } = styles

const HeaderLeftBar = () => {
  const wishlistTotalQuantity = useAppSelector(state => state.wishlist.productsId.length)
  const cartTotalQuantity = useAppSelector(getCartTotalQuantitySelector)
  return (
  <div className={headerLeftBar}>
    <HeaderCounter title="Wishlist" to="/wishlist" svgIcon={<WishlistIcon />} totalQuantity={wishlistTotalQuantity}/>
    <HeaderCounter title="Cart" to="/cart" svgIcon={<CartIcon />} totalQuantity={cartTotalQuantity}/>
  </div>);
};

export default HeaderLeftBar;
