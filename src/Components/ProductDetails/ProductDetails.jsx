import React, { useEffect, useState } from 'react'
import style from './ProductDetails.module.css'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { Link } from 'react-router-dom'
import Slider from "react-slick";
import menuData from '../../data/menu.json'
import { CartContext } from '../../Context/CartContext'
import { WishlistContext } from '../../Context/WishlistContext'
import toast from 'react-hot-toast'


export default function ProductDetails() {

      var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay:true,
    autoplaySpeed:1000
  };

  let {id,category}= useParams()
  
  const[product,setproduct]=useState(null)
  const[relatedProducts,setrelatedProducts]=useState([])
  const { addProductToCard } = React.useContext(CartContext);
  const { getItemQuantity, updateCartQuantity } = React.useContext(CartContext);
  const { wishlist, addToWishlist, removeFromWishlist } = React.useContext(WishlistContext);
  const { deleteCartItem } = React.useContext(CartContext);

  function getProduct(id){
    // if id matches a local menu item, use menu.json
    const allLocal = (menuData?.categories || []).flatMap(c=> (c.items||[]).map(i=> ({...i, categoryName: c.name})))
    const local = allLocal.find(it => it.id === id);
    if(local){
      setproduct({ images: [local.image], title: local.name, description: local.description, price: local.price, category: { name: local.categoryName } });
      // related from same local category
      setrelatedProducts(allLocal.filter(it => it.categoryName === local.categoryName && it.id !== id));
      return;
    }
    axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
    .then((res)=>{
      setproduct(res.data.data)
    })
    .catch((res)=>{
    })
  }
  useEffect(()=>{
    getProduct(id);
    GetAllProducts()
  },[id,category])

  function GetAllProducts(){
    axios.get('https://ecommerce.routemisr.com/api/v1/products')
    .then((res)=>{
      let related =res.data.data.filter((product)=>product.category.name == category);
      // merge with local menu items matching category
      const local = (menuData?.categories || []).find(c => c.name === category);
      if(local){
        const localItems = (local.items || []).map(i => ({ id: i.id, imageCover: i.image, category: { name: local.name }, title: i.name, price: i.price }));
        related = [...localItems, ...related];
      }
      setrelatedProducts(related)
    })
  }
  
  return <>
    <div className="heading flex flex-col lg:flex-row lg:h-[400px] gap-6 overflow-hidden w-[80%] mx-auto mt-8">
  <div className="w-full lg:w-1/2 flex items-center">
  <Slider {...settings} className='sliderr mx-auto w-full  overflow-hidden'>
{(product?.images || []).map((src, idx)=>
  <img key={idx} src={src} alt='' className='w-full object-cover'/>
  )}
  </Slider>
  </div>
      <div className="w-full lg:w-2/3 p-4 flex flex-col items-center justify-center">
      <h3 className='font-semibold capitalize text-2xl'>{product?.title}</h3>
      <h4 className='text-gray-700 my-4'>{product?.description}</h4>
      <h4>{product?.category.name}</h4>
      <div className="flex justify-between p-3 my-5">
  <span>{product?.price} EGP</span>
  <span><i className='fas fa-star text-yellow-400'></i>{product?.ratingsAverage}</span>
</div>
<div className='flex items-center gap-3'>
  <button className='w-full bg-amber-800 text-white rounded-md py-2 hover:bg-amber-900 focus:ring-2 focus:ring-amber-300 transition' onClick={async (e)=>{e.stopPropagation(); e.preventDefault();
  const candidate = menuData?.categories?.flatMap(c=> (c.items||[])).find(i=> i.id===id);
  try{
    let res;
    if(candidate){
      res = await addProductToCard(candidate);
    } else {
      res = await addProductToCard(id);
    }
    if(res?.data?.status === 'success') toast.success('تمت الإضافة');
    else if(res?.error) toast.error(res.message || 'Error');
  }catch(e){
    toast.error(e?.message || 'Error');
  }
}}><i className="fa-solid fa-cart-shopping me-2"></i>Add to Cart</button>
  <button onClick={async (e)=>{e.stopPropagation(); e.preventDefault(); const exists = wishlist.find(i=>i.id===id); if(exists){ await removeFromWishlist(id); toast.success('Removed from wishlist') } else { const candidate = menuData?.categories?.flatMap(c=> (c.items||[])).find(i=> i.id===id); await addToWishlist(candidate || { id, name: product?.title, price: product?.price, image: product?.images?.[0], categoryName: product?.category?.name }); // if item exists in cart, remove it
      try{ await deleteCartItem(id); }catch(e){}
      toast.success('Added to wishlist') } }} className={`text-xl ${wishlist.find(i=>i.id===product?.id) ? 'text-rose-500' : 'text-stone-400'} bg-transparent hover:bg-rose-100 p-2 px-4 rounded-full focus:ring-rose-500`}>{wishlist.find(i=>i.id===id) ? '♥' : '♡'}</button>
</div>
      </div>
    </div>
    

    <div className='row'>
{relatedProducts.length>0? (
  <div className='parent grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 w-full mt-6'>
    {relatedProducts.map((product)=> (
      <div key={product.id} className="p-3 related-products">
        <div className="product p-2 bg-white rounded shadow-sm overflow-hidden">
          <Link to={`/productdetails/${product.id}/${encodeURIComponent(product.category?.name || '')}`} className='block'>
            <img src={product.imageCover || product.image} className='w-full h-36 object-cover' alt="" />
            <div className='p-3'>
              <h3 className=' text-amber-700 text-sm'>{product.category?.name}</h3>
              <h3 className='mb-1 font-semibold'>{String(product.title || product.name)}</h3>
              <div className="flex justify-between p-1">
                <span>{product.price} EGP</span>
              </div>
            </div>
          </Link>
          <div className='p-3'>
            {getItemQuantity(product.id) > 0 ? (
              <div className="flex gap-2 mt-2">
                <button onClick={(e)=>{e.stopPropagation(); e.preventDefault(); updateCartQuantity(product.id, getItemQuantity(product.id)-1)}} className="px-3 py-1 bg-stone-100 rounded hover:bg-stone-200">-</button>
                <div className='flex-1 text-center py-1'>{getItemQuantity(product.id)}</div>
                <button onClick={(e)=>{e.stopPropagation(); e.preventDefault(); updateCartQuantity(product.id, getItemQuantity(product.id)+1)}} className="px-3 py-1 bg-amber-600 text-white rounded hover:bg-amber-700">+</button>
                <button onClick={(e)=>{e.stopPropagation(); e.preventDefault(); const exists = wishlist.find(i=>i.id===product.id); (exists? removeFromWishlist(product.id) : addToWishlist({ id: product.id, name: product.title || product.name, price: product.price, image: product.imageCover || product.image, categoryName: product.category?.name }));}} className={`text-xl ${wishlist.find(i=>i.id===product?.id) ? 'text-rose-500' : 'text-stone-400'} bg-transparent hover:bg-rose-100 p-2 px-4 rounded-full focus:ring-rose-500`}>{wishlist.find(i=>i.id===product.id) ? '♥' : '♡'}</button>
              </div>
            ) : (
              <div className='flex gap-2 items-center'>
                <button className='w-full bg-amber-800 text-white rounded-md py-2 hover:bg-amber-900 focus:ring-2 focus:ring-amber-300 transition' onClick={async (e)=>{e.stopPropagation(); e.preventDefault();
  const candidate = menuData?.categories?.flatMap(c=> (c.items||[])).find(i=> i.id===id);
  try{
    let res;
    if(candidate){
      res = await addProductToCard(candidate);
    } else {
      res = await addProductToCard(id);
    }
    if(res?.data?.status === 'success') toast.success('تمت الإضافة');
    else if(res?.error) toast.error(res.message || 'Error');
  }catch(e){
    toast.error(e?.message || 'Error');
  }
}}><i className="fa-solid fa-cart-shopping me-2"></i>Add to Cart</button>
                <button onClick={(e)=>{e.stopPropagation(); e.preventDefault(); const exists = wishlist.find(i=>i.id===product.id); (exists? removeFromWishlist(product.id) : addToWishlist({ id: product.id, name: product.title || product.name, price: product.price, image: product.imageCover || product.image, categoryName: product.category?.name }));}} className={`text-xl ${wishlist.find(i=>i.id===product?.id) ? 'text-rose-500' : 'text-stone-400'} bg-transparent hover:bg-rose-100 p-2 px-4 rounded-full focus:ring-rose-500`}>{wishlist.find(i=>i.id===product.id) ? '♥' : '♡'}</button>
              </div>
            )}
          </div>
        </div>
      </div>
    ))}
  </div>
) : <span className="loader mx-auto"></span>}
  </div>
  
  </>
  }
