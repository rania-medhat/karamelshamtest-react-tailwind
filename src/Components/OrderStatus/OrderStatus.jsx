import React, { useEffect, useState, useContext } from 'react'
import { CartContext } from '../../Context/CartContext'
import { Link, useNavigate } from 'react-router-dom'


export default function OrderStatus(){
  const [statusIndex, setStatusIndex] = useState(0)
  const statuses = ['preparing','out for delivery','delivered']
  const { getLoggedUserCart, lastOrder } = useContext(CartContext)
  const [cart, setCart] = useState(null)

  useEffect(()=>{
    let mounted = true
    async function load(){
      try{
        // prefer showing the lastOrder saved after payment
        if(lastOrder){
          if(mounted) setCart(lastOrder)
          return
        }
        const res = await getLoggedUserCart()
        if(mounted) setCart(res?.data?.data || null)
      }catch(e){ console.error(e) }
    }
    load()
    const iv = setInterval(()=>{
      setStatusIndex(i=> Math.min(i+1, statuses.length-1))
    },10000)
    return ()=>{ mounted=false; clearInterval(iv) }
  },[])

  function AnimatedWheel({step}){
    // step: 0-preparing,1-out for delivery,2-delivered
    const positions = ["translateX(0)", "translateX(40px)", "translateX(80px)"]
    const left = step <= 0 ? '0%' : step === 1 ? '33%' : '66%'
    return (
      <div className="w-full mb-4">
        <div className="relative h-14 bg-stone-50 rounded p-2 border border-stone-100">
          <div className="absolute inset-0 flex items-center justify-between px-6 text-xs">
            <div className="text-center text-gray-500">Preparing</div>
            <div className="text-center text-yellow-500">Out for delivery</div>
            <div className="text-center text-green-500">Delivered</div>
          </div>
          <div className="absolute top-1/2 transform -translate-y-1/2 left-0 right-0">
            <div className="relative h-0">
              <div className="absolute left-4 right-4 top-1/2 border-t border-dashed border-stone-200" />
              <div className="absolute" style={{ left }}>
                <div className={`w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white shadow transform transition-all duration-700`}>
                  {/* simple wheel icon */}
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="1" />
                    <path d="M12 6v6l4 2" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="heading max-w-3xl mx-auto mt-8 p-6 bg-white rounded shadow text-stone-800">
      <h2 className="text-2xl font-bold text-center mb-4">Order Status</h2>
      {/* animated wheel progress */}
      <AnimatedWheel step={statusIndex} />
      <div className="text-center mb-6">
        <p className="text-lg">Current status:</p>
        <div className="mt-2 text-amber-800 font-semibold text-xl">{statuses[statusIndex]}</div>
      </div>

      <div className="flex gap-6 items-start">
        <div className="w-2/3">
          <h3 className="font-semibold mb-2">Products in order</h3>
          {Array.isArray(cart?.products) && cart.products.length>0 ? (
            <ul className="space-y-3">
              {cart.products.map((p,idx)=> (
                <li key={idx} className="flex items-center gap-3 border p-3 rounded">
                  <img src={p?.product?.imageCover} alt="" className="w-20 h-20 object-cover rounded" />
                  <div>
                    <div className="font-semibold">{p?.product?.title}</div>
                    <div className="text-sm">Qty: {p?.count}</div>
                    <div className="text-sm">Unit price: <span className="font-medium">{(p?.price || 0).toFixed(2)} EGP</span></div>
                    <div className="text-sm">Line total: <span className="font-medium">{((p?.price || 0) * (p?.count || 0)).toFixed(2)} EGP</span></div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p>No products found in cart.</p>
          )}
        </div>
        <div className="w-1/3 flex flex-col items-center content-center">
          {/* <img src="/images/grocery-banner.png" alt="delivery" className="w-40 h-40 object-contain" />
          <div className="mt-4 text-center">
            <div className="font-semibold">Delivery</div>
            <div className="text-sm text-rose-500">Estimated time will update</div>
          </div> */}
          {/* show total cart price */}
          <div className="mt-10 w-full bg-amber-50 border border-amber-100 p-4 rounded text-center">
            <div className="text-sm text-gray-600">Items: <span className="font-medium">{Array.isArray(cart?.products) ? cart.products.reduce((s,p)=> s + (p?.count||0), 0) : 0}</span></div>
            <div className="text-lg font-semibold mt-2">Total: <span className="text-green-800">{((cart?.totalCartPrice ?? (Array.isArray(cart?.products) ? cart.products.reduce((s,p)=> s + ((p?.price||0)*(p?.count||0)), 0) : 0)) || 0).toFixed(2)} EGP</span></div>
          </div>
          <Link to="/home">
          <button className='btn-red bg-red-700 p-2 hover:bg-red-800 text-white'>Cancle Order</button></Link>
        </div>
      </div>
    </div>
  )
}
