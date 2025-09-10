import React, { useContext, useEffect, useState } from 'react'
import style from './Cart.module.css'
import { UserContext } from '../../Context/userContext'
import { CartContext } from '../../Context/CartContext'
import { WishlistContext } from '../../Context/WishlistContext'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'





export default function Cart() {

  let { getLoggedUserCart,updateCartQuantity,deleteCartItem,setnumCartItems,numCartItems, addProductToCard } = useContext(CartContext);
  const { wishlist, addToWishlist, removeFromWishlist } = useContext(WishlistContext);
  const [cartDetails, setCartDetails] = useState(null);

async function getCartItems() {

  let response = await getLoggedUserCart();

  if(response?.error){
    // Optionally show error to user
    console.error('Error fetching cart:', response.message);
    setCartDetails(null);
    return;
  }

  if(response?.data?.status==="success"){
    setCartDetails(response.data.data);
  } else {
    setCartDetails(null);
  }

  console.log(response?.data?.data);
}

  async function updateProduct(id,count){
    if(count==0){
      deleteCartItem(id);
    }
    else{
 let response=await updateCartQuantity(id,count);
    console.log(response?.data?.data);
     if(response?.data?.status==="success"){
    setCartDetails(response.data.data);
    toast.success('Cart updated successfully');
  }
  else {
    toast.error("Failed to update cart");
  }
    }
  }

async function deleteItem(productId){
  setnumCartItems(numCartItems - 1);
  let response=await deleteCartItem(productId);
  console.log(response?.data?.data);
  if(response?.data?.status==="success"){
    setCartDetails(response.data.data);
    toast.success('Product removed from cart');
  }
  else {
    toast.error("Failed to remove product from cart");
  }
}

  useEffect(()=>{getCartItems()},[])
  return <>
<h3 className='text-stone-800 text-center font-bold text-2xl m-5 heading'>Your Cart</h3>

  { (Array.isArray(cartDetails?.products) && cartDetails.products.length > 0) ?
<>
  <h3 className='text-center my-3 font-bold text-amber-800'>Total Price: {cartDetails?.totalCartPrice} EGP</h3>
<div className="cart relative overflow-x-auto shadow-md sm:rounded-lg">
  <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
      <tr>
        <th scope="col" className="px-16 py-3">
          <span className="sr-only">Image</span>
        </th>
        <th scope="col" className="px-6 py-3">
          Product
        </th>
        <th scope="col" className="px-6 py-3">
          Qty
        </th>
        <th scope="col" className="px-6 py-3">
          Price
        </th>
        <th scope="col" className="px-6 py-3">
          Action
        </th>
      </tr>
    </thead>
    <tbody>
  {(Array.isArray(cartDetails?.products) ? cartDetails.products : []).map((product, idx) => (
      <tr key={product?.product?.id || idx} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 ">
        <td className="p-4">
          <img src={product?.product?.imageCover || ''} className="w-16 md:w-32 max-w-full max-h-full" alt={product?.product?.title || ''} />
        </td>
        <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
          {String(product?.product?.title || '').split(" ").slice(0,2).join(" ")}
        </td>
        <td className="px-6 py-4">
          <div className="flex items-center">
            <button 
            onClick={()=>updateProduct(product?.product?.id, (product?.count || 0) - 1)}
            className="inline-flex items-center justify-center p-1 me-3 text-sm font-medium h-6 w-6 text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700" type="button">
              <span className="sr-only">Quantity button</span>
              <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 2">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 1h16" />
              </svg>
            </button>
            <div>
             <span>{product?.count || 0}</span>
            </div>
            <button
            onClick={()=>updateProduct(product?.product?.id, (product?.count || 0) + 1)}
            className="inline-flex items-center justify-center h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700" type="button">
              <span className="sr-only">Quantity button</span>
              <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 1v16M1 9h16" />
              </svg>
            </button>
          </div>
        </td>
        <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
          {((product?.price || product?.product?.price) || 0) * (product?.count || 0)} EGP
        </td>
  <td className="px-6 py-4 flex items-center gap-3">
    <span onClick={() => deleteItem(product?.product?.id)} className="cursor-pointer font-medium text-red-600 dark:text-red-500 hover:underline">Remove</span>
    <button onClick={async (e)=>{e.stopPropagation(); e.preventDefault(); const pid = product?.product?.id; const exists = wishlist.find(i=>i.id===pid); if(exists){ await removeFromWishlist(pid); toast.success('Removed from wishlist') } else { await addToWishlist({ id: pid, name: product?.product?.title, price: product?.price || product?.product?.price, image: product?.product?.imageCover, categoryName: product?.product?.category?.name }); // now remove from cart
    await deleteItem(pid);
    toast.success('Added to wishlist and removed from cart') } }} className={`text-xl ${wishlist.find(i=>i.id===product.id) ? 'text-rose-500' : 'text-stone-400'} bg-transparent hover:bg-rose-100 p-2 px-4 rounded-full focus:ring-rose-500`}>{wishlist.find(i=>i.id===product?.product?.id) ? '♥' : '♡'}</button>
  </td>
      </tr>
  ))}
    </tbody>
  </table>
  <Link to='/checkout' >
    <button className='w-full hover:bg-amber-900 focus:bg-amber-900 mx-auto bg-amber-800 text-white py-2 rounded'>Check Out</button>
  </Link>
</div>
</>  
:<h3 className='text-center my-3 font-bold text-amber-800 text-3xl'>Your cart is empty</h3>}
  </>
}
