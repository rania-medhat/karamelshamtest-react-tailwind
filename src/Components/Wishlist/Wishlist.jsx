import React, { useContext, useEffect, useState } from 'react'
import { WishlistContext } from '../../Context/WishlistContext'
import { CartContext } from '../../Context/CartContext'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'

export default function Wishlist(){
  const { wishlist, getWishlist, updateWishlistQuantity, removeFromWishlist, addToWishlist } = useContext(WishlistContext);
  const { addProductToCard, setnumCartItems } = useContext(CartContext);
  const [items, setItems] = useState([]);

  useEffect(()=>{
    setItems(wishlist || []);
  }, [wishlist]);

  async function updateQty(id, qty){
    const res = await updateWishlistQuantity(id, qty);
    if(res?.data?.status==='success'){
      setItems(res.data.data.items);
      toast.success('Updated');
    }
  }

  async function removeItem(id){
    const res = await removeFromWishlist(id);
    if(res?.data?.status==='success'){
      setItems(res.data.data.items);
      toast.success('Removed');
    }
  }

  async function addToCart(item){
    try{
      const res = await addProductToCard(item);
      // increment cart counter if provider exposes setter
      try{ setnumCartItems(prev => (prev || 0) + 1); }catch(e){}
      if(res?.data?.status === 'success'){
        // remove from wishlist
        await removeFromWishlist(item.id);
        setItems(prev => prev.filter(i => i.id !== item.id));
        toast.success('Added to cart and removed from wishlist');
      } else {
        toast.success('Added to cart');
      }
    }catch(e){
      toast.error('Failed to add to cart');
    }
  }

  return (
    <div className='heading max-w-7xl mx-auto p-4'>
      <h2 className='text-2xl font-bold mb-4 text-center text-stone-800'>Wishlist</h2>
      {items.length === 0 ? <div className='text-gray-500'>No items in wishlist</div> : (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
          {items.map(item => (
            <div key={item.id} className='product p-2 bg-white text-amber-800 hover:scale-105 transition-all duration-300 ease-in-out rounded-lg shadow-md overflow-hidden shadow-md'>
              <Link to={`/productdetails/${item.id}/${encodeURIComponent(item.categoryName || item.category?.name || '')}`} className='w-full block hover:text-amber-800'>
                <img src={item.image || item.imageCover} className='w-full h-40 object-cover mb-3 ' alt={item.name || item.title} />
                <div className='font-semibold text-center hover:text-amber-800'>{item.name || item.title}</div>
              </Link>
              <div className='mt-2 w-full flex items-center justify-between'>
                  <div className='font-medium'>{item.price} EGP</div>
                  <div className='text-center'>{item.qty || 1}</div>
              </div>
              <div className='mt-3 w-full flex gap-2'>
                <button onClick={()=> addToCart(item)} className='w-full bg-amber-800 text-white rounded-md py-2 hover:bg-amber-900 focus:ring-2 focus:ring-amber-300 transition'><i className="fa-solid fa-cart-shopping me-2"></i>Add to Cart</button>
                <button onClick={()=> removeItem(item.id)} className='w-1/2 bg-red-600 text-white py-2 rounded hover:bg-red-700 focus:ring-red-600'>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
