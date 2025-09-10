import React, { useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { CartContext } from '../../Context/CartContext'
import { UserContext } from '../../Context/userContext'

export default function Payment(){
  const navigate = useNavigate()
  const { getLoggedUserCart, clearLocalCart, recordOrder } = useContext(CartContext)
  const { userLogin } = useContext(UserContext)
  const [loading, setLoading] = useState(false)
  const [paid, setPaid] = useState(false)
  const [form, setForm] = useState({name:'', card:'', exp:'', cvv:''})

  useEffect(()=>{
    // try to prefill cardholder name from localStorage or any stored user name
    const storedName = localStorage.getItem('userName') || '';
    if(storedName){
      setForm(f => ({...f, name: storedName}))
    }
  }, [userLogin])

  async function handlePay(e){
    e.preventDefault()
    setLoading(true)
    // simulate payment delay
    setTimeout(async ()=>{
      setLoading(false)
      setPaid(true)
      // capture the current cart snapshot and save as lastOrder before clearing
      try{
        const res = await getLoggedUserCart()
        const cartData = res?.data?.data || null
        if(cartData){
          recordOrder(cartData)
        }
      }catch(e){ console.error('Failed to capture cart before clearing', e) }
      // clear local cart
      try{ clearLocalCart() }catch(e){/* ignore */}
      // small delay then navigate to order status
      setTimeout(()=>{
        navigate('/order-status')
      }, 1200)
    }, 2000)
  }

  return (
<div className="heading max-w-md mx-auto mt-8 p-6 bg-rose-50 rounded shadow">
      <h2 className="text-2xl font-bold text-center text-rose-700 mb-4">Order Payment</h2>
      {paid ? (
        <div className="text-center">
          <div className="text-6xl">✅</div>
          <p className="mt-2">Order Successfully Payed</p>
        </div>
      ) : (
        <form onSubmit={handlePay} className="flex flex-col gap-3">
          <input required placeholder="Cardholder name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="p-2 border" />
          <input required placeholder="Card number" value={form.card} onChange={e=>setForm({...form,card:e.target.value})} className="p-2 border" />
          <div className="flex gap-2">
            <input required placeholder="MM/YY" value={form.exp} onChange={e=>setForm({...form,exp:e.target.value})} className="p-2 border flex-1" />
            <input required placeholder="CVV" value={form.cvv} onChange={e=>setForm({...form,cvv:e.target.value})} className="p-2 border w-24" />
          </div>
          <button type="submit" className="bg-rose-800 hover:bg-rose-700 transition text-white py-2 rounded">
            <i class="fa-solid fa-money-bill me-1"></i>
            {loading ? 'Processing...' : 'Pay'}
          </button>
        </form>
      )}
    </div>
  )
}
