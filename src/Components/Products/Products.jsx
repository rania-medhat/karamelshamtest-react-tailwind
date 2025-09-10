import React from 'react'
import style from './Products.module.css'
import { Link, useLocation } from 'react-router-dom';
import menuData from '../../data/menu.json'
import { useContext } from 'react'
import { CartContext } from '../../Context/CartContext'
import { WishlistContext } from '../../Context/WishlistContext'
import toast from 'react-hot-toast'

export default function Products() {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const q = params.get('q') || '';

  // use only local menu items (remove remote API products)
  const local = (menuData?.categories || []).flatMap(c => (c.items || []).map(i => ({ id: i.id, imageCover: i.image, category: { name: c.name }, title: i.name, price: i.price })));
  let combined = [...local];
  if (q) {
    combined = combined.filter(p => (String(p.title) + ' ' + (p.category?.name || '')).toLowerCase().includes(q.toLowerCase()));
  }

  const { addProductToCard, getItemQuantity, updateCartQuantity } = useContext(CartContext);
  const { wishlist, addToWishlist, removeFromWishlist } = useContext(WishlistContext);
  const { deleteCartItem } = useContext(CartContext);

  return (<>
<div className="heading text-center my-5">
    <h1 className='text-2xl font-bold text-stone-800'>Welcome to Our Store</h1>
    <p className='text-gray-600'>Discover the best products just for you</p>
  </div>

    <div className='flex flex-wrap -mx-3 '>
      {combined.length > 0 ? combined.map((product) => (
        <div key={product.id} className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 p-3 ">
          <div className="product p-2 bg-white text-amber-800 hover:scale-105 transition-all duration-300 ease-in-out rounded-lg shadow-md overflow-hidden shadow-md ">
            {/* whole card links to details; prevent navigation when clicking action buttons */}
            <Link to={`/productdetails/${product.id}/${encodeURIComponent(product.category?.name || '')}`} className='block ProductDetails'>
            <div className='img w-full bg-rose-100 p-3 '>
<img src={product.imageCover} className='w-full h-44 object-cover hover:scale-105 transition-all duration-300 ease-in-out' alt={product.title} />
            </div>
              
              <div className='p-3'>
                <h3 className=' text-amber-800 text-sm'>{product.category?.name}</h3>
                <h3 className='mb-3 font-semibold text-amber-800 '>{String(product.title)}</h3>
                <div className="flex justify-between items-center">
                  <span className='text-amber-800 font-medium'>{product.price} EGP</span>
                </div>
              </div>
            </Link>
            <div className='p-3'>
              {getItemQuantity(product.id) > 0 ? (
                <div className="flex gap-2 items-center">

<button onClick={async (e)=>{e.stopPropagation(); e.preventDefault();
   const exists = wishlist.find(i=>i.id===product.id);
    if(exists){ await removeFromWishlist(product.id) } else { await addToWishlist({ id: product.id, name: product.title, price: product.price, image: product.imageCover, categoryName: product.category?.name }); try{ await deleteCartItem(product.id); }catch(e){} } }} className={`text-xl ${wishlist.find(i=>i.id===product.id) ? 'text-rose-500' : 'text-stone-400'} bg-transparent hover:bg-rose-100 p-2 px-4 rounded-full focus:ring-rose-500`}>
                    {wishlist.find(i=>i.id===product.id) ? '♥' : '♡'}
                  </button>

                  <button onClick={(e)=>{e.stopPropagation(); e.preventDefault(); updateCartQuantity(product.id, getItemQuantity(product.id)-1)}} className="px-3 py-1 bg-stone-100 rounded hover:bg-stone-200 ring-1 ring-amber-800 focus:ring-amber-800 text-amber-800">-</button>
                  <div className='flex-1 text-center py-1'>{getItemQuantity(product.id)}</div>
                  <button onClick={(e)=>{e.stopPropagation(); e.preventDefault(); updateCartQuantity(product.id, getItemQuantity(product.id)+1)}} className="px-3 py-1 bg-amber-800 text-white rounded hover:bg-amber-900 focus:ring-amber-800 ring-1 ring-amber-800">+</button>
                </div>
              ) : (
                <div className='flex gap-2 items-center'>
                  <button onClick={async (e)=>{e.stopPropagation(); e.preventDefault();
   const exists = wishlist.find(i=>i.id===product.id);
    if(exists){ await removeFromWishlist(product.id) } else { await addToWishlist({ id: product.id, name: product.title, price: product.price, image: product.imageCover, categoryName: product.category?.name }); try{ await deleteCartItem(product.id); }catch(e){} } }} className={`text-xl ${wishlist.find(i=>i.id===product.id) ? 'text-rose-500' : 'text-stone-400'} bg-transparent hover:bg-rose-100 p-2 px-4 rounded-full focus:ring-rose-500`}>
                    {wishlist.find(i=>i.id===product.id) ? '♥' : '♡'}
                  </button>
                  <button onClick={async (e)=>{e.stopPropagation(); e.preventDefault(); try{ const res = await addProductToCard(product); if(res?.data?.status==='success') toast.success('Added to cart'); }catch(err){toast.error('Error adding to cart')}}} type="button" className="w-full bg-amber-800 text-white rounded-md py-2 hover:bg-amber-900 focus:ring-2 focus:ring-amber-300 transition"><i className="fa-solid fa-cart-shopping me-2"></i>Add to Cart</button>
                  
                </div>
              )}
            </div>
          </div>
        </div>
      )) : <div className='text-center w-full py-10'>No Products</div>}
    </div>
    </>
  )
}
