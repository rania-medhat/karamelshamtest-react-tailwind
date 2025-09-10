import React from 'react'
import { useParams, Link } from 'react-router-dom'
import menuData from '../../data/menu.json'
import { useContext } from 'react'
import { CartContext } from '../../Context/CartContext'
import { WishlistContext } from '../../Context/WishlistContext'
import toast from 'react-hot-toast'

export default function CategoryProducts(){
  const { category } = useParams();
  const decoded = decodeURIComponent(category || '');
  const categories = Array.isArray(menuData?.categories) ? menuData.categories : [];
  const cat = categories.find(c => c.name === decoded);
  const allItems = cat ? (cat.items || []) : [];

  const { addProductToCard, getItemQuantity, updateCartQuantity, deleteCartItem } = useContext(CartContext);
  const { wishlist, addToWishlist, removeFromWishlist } = useContext(WishlistContext);
  const [priceFilter, setPriceFilter] = React.useState('');

  async function handleAdd(item){
    const res = await addProductToCard(item);
    if(res?.data?.status === 'success'){
      console.log('Added', item.name);
    }
  }

  const filtered = allItems.filter(it => {
    const price = it.price || 0;
    if(priceFilter){
      const [min,max] = priceFilter.split('-').map(Number);
      if(price < min || price > max) return false;
    }
    return true;
  });

  return <div className='categoryproducts grid grid-cols-1 md:grid-cols-4 gap-6 mt-5'>
    <aside className='col-span-1 p-4 border rounded-md'>
      <h3 className='font-semibold mb-3 heading'>Categories</h3>
      <ul>
        {categories.map((c, idx) => (
          <li key={idx}>
            <Link className={`block hover:text-black focus:text-black py-1 text-sm ${c.name===decoded? 'font-bold':''}`} to={`/categories/${encodeURIComponent(c.name)}`}>{c.name}</Link>
          </li>
        ))}
      </ul>
      <hr className='my-4' />
      <h4 className='font-semibold'>Prices Range</h4>
      <div className='mt-2'>
        <select value={priceFilter} onChange={e=>setPriceFilter(e.target.value)} className='p-2 border w-full'>
          <option value=''>All</option>
          <option value='0-30'>0 - 30</option>
          <option value='31-60'>31 - 60</option>
          <option value='61-100'>61 - 100</option>
          <option value='101-500'>101 - 500</option>
        </select>
      </div>
    </aside>
    <main className='col-span-3'>
      <h2 className="text-2xl font-bold mb-4">{decoded}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(it => (
            <div key={it.id} className="product p-2 bg-white text-amber-800 hover:scale-105 transition-all duration-300 ease-in-out rounded-lg shadow-md overflow-hidden shadow-md">
            <img src={it.image} alt={it.name} className="w-full h-40 object-cover rounded" />
            <div className="mt-2 font-semibold">{it.name}</div>
            <div className="text-sm text-gray-600">{it.description}</div>
            <div className="mt-2 font-bold">{it.price} EGP</div>
            


                {getItemQuantity(it.id) > 0 ? (
                <div className="flex gap-2 items-center">

                <button onClick={async (e)=>{e.stopPropagation(); e.preventDefault();
   const exists = wishlist.find(i=>i.id===it.id);
    if(exists){ await removeFromWishlist(it.id) } else { await addToWishlist({ id: it.id, name: it.name, price: it.price, image: it.image, categoryName: decoded }); try{ await deleteCartItem(it.id); }catch(e){} } }} className={`text-xl ${wishlist.find(i=>i.id===it.id) ? 'text-rose-500' : 'text-stone-400'} bg-transparent hover:bg-rose-100 p-2 px-4 rounded-full focus:ring-rose-500`}>
                    {wishlist.find(i=>i.id===it.id) ? '♥' : '♡'}
                  </button>

                  <button onClick={(e)=>{e.stopPropagation(); e.preventDefault(); updateCartQuantity(it.id, getItemQuantity(it.id)-1)}} className="px-3 py-1 bg-stone-100 rounded hover:bg-stone-200 ring-1 ring-amber-800 focus:ring-amber-800 text-amber-800">-</button>
                  <div className='flex-1 text-center py-1'>{getItemQuantity(it.id)}</div>
                  <button onClick={(e)=>{e.stopPropagation(); e.preventDefault(); updateCartQuantity(it.id, getItemQuantity(it.id)+1)}} className="px-3 py-1 bg-amber-800 text-white rounded hover:bg-amber-900 focus:ring-amber-800 ring-1 ring-amber-800">+</button>
                </div>
              ) : (
                
                

                <div className='flex gap-2 items-center'>
                    <button onClick={async (e)=>{e.stopPropagation(); e.preventDefault();
   const exists = wishlist.find(i=>i.id===it.id);
    if(exists){ await removeFromWishlist(it.id) } else { await addToWishlist({ id: it.id, name: it.name, price: it.price, image: it.image, categoryName: decoded }); try{ await deleteCartItem(it.id); }catch(e){} } }} className={`text-xl ${wishlist.find(i=>i.id===it.id) ? 'text-rose-500' : 'text-stone-400'} bg-transparent hover:bg-rose-100 p-2 px-4 rounded-full focus:ring-rose-500`}>
                    {wishlist.find(i=>i.id===it.id) ? '♥' : '♡'}
                  </button>
                  <button onClick={async (e)=>{e.stopPropagation(); e.preventDefault(); try{ const res = await addProductToCard(it); if(res?.data?.status==='success') toast.success('Added to cart'); }catch(err){toast.error('Error adding to cart')}}} type="button" className="w-full bg-amber-800 text-white rounded-md py-2 hover:bg-amber-900 focus:ring-2 focus:ring-amber-300 transition"><i className="fa-solid fa-cart-shopping me-2"></i>Add to Cart</button>
                  
                </div>
                
              )}

{/* copilot add to card */}
{/* <button onClick={(e)=>{e.stopPropagation(); e.preventDefault(); updateCartQuantity(it.id, getItemQuantity(it.id)-1)}} className="px-3 py-1 bg-stone-100 rounded hover:bg-stone-200 ring-1 ring-amber-800 focus:ring-amber-800 text-amber-800">-</button>
                  <div className='flex-1 text-center py-1'>{getItemQuantity(it.id)}</div>
                  <button onClick={(e)=>{e.stopPropagation(); e.preventDefault(); updateCartQuantity(it.id, getItemQuantity(it.id)+1)}} className="px-3 py-1 bg-amber-800 text-white rounded hover:bg-amber-900 focus:ring-amber-800 ring-1 ring-amber-800">+</button>



              <button onClick={() => handleAdd(it)} className="w-full bg-amber-800 text-white rounded-md py-2 hover:bg-amber-900 focus:ring-2 focus:ring-amber-300 transition"><i className="fa-solid fa-cart-shopping me-2"></i>Add to cart</button>
              <button onClick={async (e)=>{e.stopPropagation(); e.preventDefault(); const exists = wishlist.find(x=>x.id===it.id); if(exists){ await removeFromWishlist(it.id); } else { await addToWishlist({ id: it.id, name: it.name, price: it.price, image: it.image, categoryName: decoded }); try{ await deleteCartItem(it.id); }catch(err){} } }} className='text-xl text-rose-500 bg-transparent hover:bg-rose-100 p-2 px-4 rounded-full focus:ring-rose-500'>
                {wishlist.find(x=>x.id===it.id) ? '♥' : '♡'}
              </button> */}
            </div>
          
        ))}
        {filtered.length === 0 && <div className="text-gray-500">لا يوجد منتجات في هذه الفئة.</div>}
      </div>
    </main>
  </div>
}
