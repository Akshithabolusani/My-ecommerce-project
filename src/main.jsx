import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './app/store.js'
import Smartphones from './features/Smartphones.jsx'
import Fragrances from './features/Fragrances'
import Laptops from './features/Laptops.jsx'
import Groceries from './features/Groceries.jsx'
import Cart from './features/cart/Cart'; 
import Loginform from './features/Loginform.jsx'
import AppProduct from './AppProduct.jsx'
import {
  createBrowserRouter,
  RouterProvider,
  Route,
  Link,
} from "react-router-dom";
import Products from './features/Products.jsx'
import ProductDetail from './features/ProductDetail.jsx'
import SignupForm from './features/Signupform.jsx'
// import Home from './features/Home.jsx'

<Products></Products>

const router = createBrowserRouter([
  {
    
    path: '/',
    element: <App />,
    
    children: [
      //  {
      //    index: true,
      //   // path: '/home', // ✅ important: no leading slash!
      //   element: <Home />,
       
      // },
      {
        path: 'smartphones', // ✅ important: no leading slash!
        element: <Smartphones />,
      },
      {
        path: 'laptops',
        element: <Laptops />,
      },
      {
        path: 'fragrances',
        element: <Fragrances />,
      },
      {
        path: 'groceries',
        element: <Groceries />,
      },
      { 
        path: 'cart',
         element: <Cart />
         },
           { 
            path: 'login',
             element: <Loginform /> 
            },
            {
              path:'signup',
              element:<SignupForm/>
            },
            {
                path: "products/:id",     // dynamic product route
               element: <ProductDetail />, // component to show 1 product
            }

    ],
  },
]);
    
createRoot(document.getElementById('root')).render(

  <Provider store={store}>
   <RouterProvider router={router} />
  </Provider>

)
