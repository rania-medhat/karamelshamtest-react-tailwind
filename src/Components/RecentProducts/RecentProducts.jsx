import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../Context/CartContext';
import { WishlistContext } from '../../Context/WishlistContext';
import toast from 'react-hot-toast';
import menuData from '../../data/menu.json';


export default function RecentProducts({ filters = {} }){
  const { addProductToCard, setnumCartItems, numCartItems, getItemQuantity, updateCartQuantity } = useContext(CartContext);
  const { wishlist, addToWishlist, removeFromWishlist, getItemQuantity: getWishlistQuantity } = useContext(WishlistContext);
  const [loadingId, setLoadingId] = useState(null);

  async function handleAddToCart(arg){
    // arg can be apiId (string/number) or local item object
    try{
      setLoadingId(arg?.id || arg);
      let res;
      if (arg && typeof arg === 'object'){
        // local item
        res = await addProductToCard(arg);
        setnumCartItems((prev)=> (prev || 0) + 1);
      } else {
        // remote api id
        setnumCartItems((prev)=> (prev || 0) + 1);
        res = await addProductToCard(arg);
      }
      if(res?.error){
        toast.error(res.message || 'حدث خطأ');
      } else if(res?.data?.status === 'success'){
        toast.success('تمت الإضافة');
      } else {
        toast.success('تمت الإضافة');
      }
    }catch(e){
      console.error(e);
      toast.error(e?.message || 'حدث خطأ غير متوقع');
    } finally{
      setLoadingId(null);
    }
  }

  // flatten menu data
  const menuItems = [];
  if (Array.isArray(menuData?.categories)){
    menuData.categories.forEach(cat => {
      (cat.items || []).forEach(item => {
        menuItems.push({ ...item, categoryName: cat.name });
      });
    });
  }

  // apply filters prop: { q, category, minPrice, maxPrice }
  let filtered = menuItems;
  if(filters){
    const { q, category, minPrice, maxPrice } = filters;
    if(q) filtered = filtered.filter(i => (i.name + ' ' + i.description + ' ' + i.categoryName).toLowerCase().includes(q.toLowerCase()));
    if(category) filtered = filtered.filter(i => i.categoryName === category);
    if(typeof minPrice === 'number') filtered = filtered.filter(i => (i.price||0) >= minPrice);
    if(typeof maxPrice === 'number') filtered = filtered.filter(i => (i.price||0) <= maxPrice);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map(item => (
            <div key={item.id} className="p-3">
              <div className="product p-2 bg-white text-amber-800 hover:scale-105 transition-all duration-300 ease-in-out rounded-lg shadow-md overflow-hidden shadow-md">
                  <Link to={`/productdetails/${item.id}/${encodeURIComponent(item.categoryName)}`} className="block">
                  <div className="img w-full bg-rose-100 p-3">
                    <img src={item.image} className="w-full h-44 object-cover" alt={item.name} />
                  </div>
                    <div className="p-4">
                      <h3 className="text-stone-600 text-sm">{item.categoryName}</h3>
                      <h3 className="mb-2 mt-1 font-semibold text-stone-800">{item.name}</h3>
                      {/* <p className="text-sm text-stone-600 mb-2">{item.description.split("").slice(0,20).join("")}</p> */}
                      <div className="flex items-center justify-between text-sm text-stone-700">
                        <span className="font-medium text-amber-700">{item.price} EGP</span>
                      </div>
                    </div>
                  </Link>
                  
                    <div className="p-4 flex justify-between items-center gap-2">
                      <button onClick={(e)=>{e.stopPropagation(); e.preventDefault(); (wishlist.find(i=>i.id===item.id)? removeFromWishlist(item.id) : addToWishlist(item)).then(res=>{ if(res?.data?.status==='success'){ toast.success(wishlist.find(i=>i.id===item.id)? 'Removed from wishlist' : 'Added to wishlist') }})}} className={`text-xl ${wishlist.find(i=>i.id===item.id) ? 'text-rose-500' : 'text-stone-400'} bg-transparent hover:bg-rose-100 p-2 px-4 rounded-full focus:ring-rose-500`}>
                        {wishlist.find(i=>i.id===item.id) ? '♥' : '♡'}
                      </button>
                      {getItemQuantity(item.id) > 0 ? (
                        <div className="flex gap-2 items-center">
                          <button onClick={(e)=>{e.stopPropagation(); e.preventDefault(); updateCartQuantity(item.id, getItemQuantity(item.id)-1)}} className="px-3 py-1 bg-stone-100 rounded hover:bg-stone-200 ring-1 ring-amber-800 focus:ring-amber-800 text-amber-800">-</button>
                          <div className='flex-1 text-center py-1'>{getItemQuantity(item.id)}</div>
                          <button onClick={(e)=>{e.stopPropagation(); e.preventDefault(); updateCartQuantity(item.id, getItemQuantity(item.id)+1)}} className="px-3 py-1 bg-amber-800 text-white rounded hover:bg-amber-900 focus:ring-amber-800 ring-1 ring-amber-800">+</button>
                        </div>
                      ) : (
                        
                        <button onClick={(e)=>{e.stopPropagation(); e.preventDefault(); handleAddToCart(item.apiId ? item.apiId : item)}} className="w-full bg-amber-800 text-white rounded-md py-2 hover:bg-amber-900 focus:ring-2 focus:ring-amber-300 transition">
                          <i class="fa-solid fa-cart-shopping me-1"></i>
                          {loadingId === (item.id || item.apiId) ? <i className="fas fa-spinner fa-spin"></i> : 'Add to Cart'}
                        </button>

                        
                        
                      )}
                    </div>
                </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center py-10"><span className="loader mx-auto"></span></div>
      )}
    </div>
  );
}
