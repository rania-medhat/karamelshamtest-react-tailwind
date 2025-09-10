import React, { useState } from 'react'
import toast from 'react-hot-toast'

export default function ContactUs(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)

  async function handleSend(e){
    e.preventDefault();
    if(!name.trim() || !email.trim() || !message.trim()){
      toast.error('من فضلك املأ كل الحقول')
      return
    }
    setSending(true)
    // simulate sending request
    try{
      await new Promise(res => setTimeout(res, 700))
      // clear inputs
      setName('')
      setEmail('')
      setMessage('')
      toast.success('تم إرسال الرسالة')
    }catch(err){
      toast.error('فشل الإرسال')
    }finally{
      setSending(false)
    }
  }

  return (
    <div className='max-w-4xl mx-auto p-6 my-8 bg-rose-100 rounded-lg shadow-lg text-center heading'>
      <h2 className='text-3xl font-bold text-amber-800 mb-3'>اتصل بنا</h2>
      <p className='text-stone-700 mb-4 '>لو عندك سؤال عن الطلبات، الفروع، أو أي شيء تاني — احنا دايمًا جاهزين نساعدك.</p>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-8'>
        <div className='w-1/2'>
          <h3 className='font-semibold mb-2'>معلومات التواصل</h3>
          <p className='text-stone-600'>الهاتف: <span className='font-medium'>19509</span></p>
          <p className='text-stone-600'>البريد: <span className='font-medium'>info@karamelsham.example</span></p>
          <p className='text-stone-600 mt-2'>العنوان: فروع متعددة في مصر — راجع صفحة الفروع للمزيد.</p>
        </div>
        <form onSubmit={handleSend} className='space-y-3'>
          <input value={name} onChange={e=>setName(e.target.value)} className='w-full p-2 border rounded' placeholder='اسمك' />
          <input value={email} onChange={e=>setEmail(e.target.value)} className='w-full p-2 border rounded' placeholder='بريدك الإلكتروني' />
          <textarea value={message} onChange={e=>setMessage(e.target.value)} className='w-full p-2 border rounded' rows={4} placeholder='رسالتك' />
          <button type='submit' disabled={sending} className=' bg-amber-800 text-white rounded-md py-2 hover:bg-amber-900 focus:ring-2 focus:ring-amber-300 transition'>
            {sending ? 'جاري الإرسال...' : 'أرسل الرسالة'}
          </button>
        </form>
      </div>
    </div>
  )
}
