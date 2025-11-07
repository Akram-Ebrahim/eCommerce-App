import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { 
  persistStore, 
  persistReducer,
  PURGE,
  FLUSH,
  PAUSE,
  PERSIST,
  REHYDRATE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // defaults to localStorage for web
// slices
import categories from '@store/categories/categoriesSlice';
import products from '@store/products/productsSlice';
import cart from '@store/cart/cartSlice';
import wishlist from '@store/wishlist/wishlistSlice';
import auth from '@store/auth/authSlice';
import orders from "@store/orders/ordersSlice";
import toasts from '@store/toasts/toastsSlice';

/*
  * Redux Persist *
    - Keeps Redux state saved across page reloads or browser restarts.
    - It stores the state (e.g. cart, user data) in localStorage or sessionStorage,
    - and automatically rehydrates the Redux store on app startup.
*/

const rootPersistConfig = {
  key: 'root',
  storage,
  whitelist: ['cart', 'auth']
}

const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['user','accessToken']
}

const cartPersistConfig = {
  key: 'cart',
  storage,
  whitelist: ["items"],
};

const rootReducer = combineReducers({
  categories,
  products,
  cart: persistReducer(cartPersistConfig, cart),
  wishlist,
  auth: persistReducer(authPersistConfig, auth),
  orders,
  toasts
});

const persistedReducer = persistReducer(rootPersistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          PURGE,FLUSH,PAUSE,PERSIST,REHYDRATE,REGISTER,'toasts/addToast'
        ],
        ignoredPaths: [/^toasts\.records\.\d+\.onCloseToast$/]
      },
    })
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch

// persistor , store
const persistor = persistStore(store);
export { store, persistor };