import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// layouts
const MainLayout = lazy(() => import('@layouts/MainLayout/MainLayout'));
const ProfileLayout = lazy(() => import('@layouts/ProfileLayout/ProfileLayout'));

// Lazy Loading Pages When Called
const Home = lazy(() => import('@pages/Home'));
const Products = lazy(() => import('@pages/Products'));
const Categories = lazy(() => import('@pages/Categories'));
const About = lazy(() => import('@pages/About'));
const Cart = lazy(() => import('@pages/Cart'));
const Wishlist = lazy(() => import('@pages/Wishlist'));
const Login = lazy(() => import('@pages/Login'));
const Register = lazy(() => import('@pages/Register'));
const Account = lazy(() => import('@pages/Account'));
const Orders = lazy(() => import('@pages/Orders'));
import Error from '@pages/Error';

import { CustomSuspenseWithFallback } from '@components/feedback';
import { LottieHandler } from '@components/feedback';
import ProtectedRoute from '@components/Auth/ProtectedRoute';

const appRouter = createBrowserRouter([
  {
    path: '/',
    element: (
      <Suspense fallback= {
        <div style={{marginTop: "10%"}}>
          <LottieHandler type='loading' message='Loading Please Wait...'/>
        </div>
      }>
        <MainLayout />
      </Suspense>
    ),
    errorElement: <Error /> ,
    children: [
      {
        index: true,
        element: (
          <CustomSuspenseWithFallback>
            <Home />
          </CustomSuspenseWithFallback>)
      },
      {
        path: "categories",
        element: (
          <CustomSuspenseWithFallback>
            <Categories />
          </CustomSuspenseWithFallback>
        )
      },
      {
        path: "categories/products/:prefix",
        element: (
          <CustomSuspenseWithFallback>
            <Products />
          </CustomSuspenseWithFallback>
        ),
        loader: ({params}) => {
          if (typeof params.prefix !== "string" || !/^[a-z]+$/i.test(params.prefix)) {
            throw new Response("Bad Request", {
              status: 400,
              statusText: "Category Not Found"
            })
          }
          return true;
        }
      },
      {
        path: "about",
        element: (
          <CustomSuspenseWithFallback>
            <About />
          </CustomSuspenseWithFallback>
        )
      },
      {
        path: "login",
        element: (
          <CustomSuspenseWithFallback>
            <Login />
          </CustomSuspenseWithFallback>
        )
      },
      {
        path: "register",
        element: (
          <CustomSuspenseWithFallback>
            <Register />
          </CustomSuspenseWithFallback>
        )
      },
      {
        path: "cart",
        element: (
          <CustomSuspenseWithFallback>
            <Cart />
          </CustomSuspenseWithFallback>
        )
      },
      {
        path: "wishlist",
        element: (
          <ProtectedRoute>
            <CustomSuspenseWithFallback>
              <Wishlist />
            </CustomSuspenseWithFallback>
          </ProtectedRoute>
        )
      },
      {
        path: "account",
        element: (
          // protected routes >> prevent user access this page while logged out
          <ProtectedRoute>
            <CustomSuspenseWithFallback>
              <ProfileLayout />
            </CustomSuspenseWithFallback>
          </ProtectedRoute>
        ),
        children: [
          {
            index: true, 
            element: <CustomSuspenseWithFallback><Account /></CustomSuspenseWithFallback>
          },
          {
            path: 'orders', 
            element: <CustomSuspenseWithFallback><Orders /></CustomSuspenseWithFallback>
          },
        ]
      },
    ]
  }
])

const AppRouter = () => {
  return (
    <RouterProvider router={appRouter} />
  )
}
export default AppRouter;