import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@store";

/*
  * Using createSelector for memoization *
    - This selector caches the computed value (totalQuantity)
    - and only recalculates when `state.cart.items` reference changes.
    - It prevents unnecessary recalculations and improves performance
  * compared to using useSelector with inline logic on every render *
*/
export const getCartTotalQuantitySelector = createSelector(
  (state: RootState)=> state.cart.items,
  (items) => {
    const totalQuantity = Object.values(items).reduce((acc,val) => {
    return acc += val
  },0)
    return totalQuantity;
  }
)