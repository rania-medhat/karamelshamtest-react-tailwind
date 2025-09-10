
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout/Layout.jsx'
import Home from './Components/Home/Home.jsx'
import Cart from './Components/Cart/Cart.jsx'
import Categories from './Components/Categories/Categories.jsx'
import CategoryProducts from './Components/CategoryProducts/CategoryProducts.jsx'
import Brands from './Components/Brands/Brands.jsx'
import Products from './Components/Products/Products.jsx'
import ContactUs from './Components/ContactUs/ContactUs.jsx'
import Checkout from './Components/Checkout/Checkout.jsx'
import Payment from './Components/Payment/Payment.jsx'
import OrderStatus from './Components/OrderStatus/OrderStatus.jsx'
import AllOrders from './Components/AllOrders/AllOrders.jsx'
import Login from './Components/Login/Login.jsx'
import Register from './Components/Register/Register.jsx'
import ProductDetails from './Components/ProductDetails/ProductDetails.jsx'
import NotFound from './Components/NotFound/NotFound.jsx'
import Wishlist from './Components/Wishlist/Wishlist.jsx'
import CounterContextProvider from "./Context/CounterContext"
import UserContextProvider from './Context/userContext.jsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import CartContextProvider from './Context/CartContext.jsx'
import WishlistContextProvider from './Context/WishlistContext.jsx'
import { Toaster } from 'react-hot-toast';


let query=new QueryClient();
let x = createBrowserRouter([{
  path:'' , element : <Layout/>,children:[
  // {index: true , element: <Home/>},
  {path:'home' , element: <Home/>},
    {path:'login' , element: <Login/>},
    {index: true , element: <Register/>},
    {path:'cart' , element: <Cart/>},
  {path:'brands' , element: <Brands/>},
  {path:'contact' , element: <ContactUs/>},
    {path:'categories' , element: <Categories/>},
  {path:'categories/:category' , element: <CategoryProducts/>},
    {path:'products' , element: <Products/>},
    {path:'checkout' , element: <Checkout/>},
  {path:'payment' , element: <Payment/>},
  {path:'order-status' , element: <OrderStatus/>},
  {path:'wishlist' , element: <Wishlist/>},
    {path:'Cart/allorders' , element: <AllOrders/>},
    {path:'productdetails/:id/:category' , element: <ProductDetails/>},
    {path:'*' , element: <NotFound/>},
  ]
}])
function App() {

  return(
    <>
<UserContextProvider>
  <CounterContextProvider>
    <QueryClientProvider client={query}>
      <CartContextProvider>
        <WishlistContextProvider>
          <RouterProvider router={x}></RouterProvider>
          <Toaster/>
        </WishlistContextProvider>
      </CartContextProvider>
      <ReactQueryDevtools/>
    </QueryClientProvider>
  </CounterContextProvider>
</UserContextProvider>
  

    

  </>
  );
}

export default App
