import React, { useContext } from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom'
import{useFormik} from "formik";
import axios from"axios";
import { UserContext } from '../../Context/userContext';
import { CartContext } from '../../Context/CartContext';




export default function Checkout() {

  const navigate = useNavigate()

  let { checkout } = useContext(CartContext);
  let { cartId } = useContext(CartContext);

  let formik = useFormik({
    initialValues:{
      
      details:"",
      phone:"",
      city:"",

    },
    onSubmit:()=>handleCheckout(cartId,"http://localhost:5174/Cart"),
  });

  

  const [mapUrl, setMapUrl] = useState('');

  function setLocationFromBrowser(){
    if(!navigator.geolocation){
      alert('Geolocation not supported');
      return;
    }
    navigator.geolocation.getCurrentPosition((pos)=>{
      const { latitude, longitude } = pos.coords;
      const url = `https://www.google.com/maps?q=${latitude},${longitude}&z=16&output=embed`;
      setMapUrl(url);
      // set the details field to a human readable maps link
      formik.setFieldValue('details', `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`);
      formik.setFieldValue('city', 'Current location');
    }, (err)=>{
      alert('Could not get location: ' + err.message);
    })
  }

  async function handleCheckout(cartId,url) {
    // For the demo flow we navigate to a local payment page which simulates payment
    navigate('/payment')
  }
  
  

  return <>
  <h2 className='heading font-bold text-2xl text-center my-4 text-amber-700'> Compelete Order</h2>
    <form onSubmit={formik.handleSubmit} className="max-w-md mx-auto bg-amber-50 p-6 rounded-lg shadow-md border border-amber-100">

  <div className="relative z-0 w-full mb-5 group">
  <input type="text" name="details"
  value={formik.values.details}
  onChange={formik.handleChange}
  onBlur={formik.handleBlur}
  id="details" className="block py-2.5 px-0 w-full text-sm text-stone-800 bg-transparent border-0 border-b-2 border-amber-200 appearance-none focus:outline-none focus:ring-0 focus:border-amber-600 peer" placeholder=" " required />
      <label htmlFor="details" className="peer-focus:font-medium left-0 absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-emerald-600 peer-focus:dark:text-emerald-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Enter your details</label>
  </div>
  <div className="relative z-0 w-full mb-5 group">
  <input type="tel" name="phone"
  value={formik.values.phone}
  onChange={formik.handleChange}
  onBlur={formik.handleBlur}
  id="phone" className="block py-2.5 px-0 w-full text-sm text-stone-800 bg-transparent border-0 border-b-2 border-amber-200 appearance-none focus:outline-none focus:ring-0 focus:border-amber-600 peer" placeholder=" " required />
      <label htmlFor="phone" className="peer-focus:font-medium left-0 absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-emerald-600 peer-focus:dark:text-emerald-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Enter your phone</label>
      {formik.errors.phone && formik.touched.phone? <div className="p-4 mb-4 text-sm text-red-800 rounded-lg" role="alert">
        <span className="font-medium">{formik.errors.phone}</span>
      </div> :null}
  </div>
  <div className="relative z-0 w-full mb-5 group">
  <input type="text" name="city"
  value={formik.values.city}
  onChange={formik.handleChange}
  onBlur={formik.handleBlur}
  id="city" className="block py-2.5 px-0 w-full text-sm text-stone-800 bg-transparent border-0 border-b-2 border-amber-200 appearance-none focus:outline-none focus:ring-0 focus:border-amber-600 peer" placeholder=" " required />
      <label htmlFor="city" className="peer-focus:font-medium left-0 absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-emerald-600 peer-focus:dark:text-emerald-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Enter your city</label>
      {formik.errors.city && formik.touched.city? <div className="p-4 mb-4 text-sm text-red-800 rounded-lg" role="alert">
        <span className="font-medium">{formik.errors.city}</span>
      </div> :null}
  </div>
  <div className='flex gap-4 items-center'>
  <button type="submit" 
  
   className="w-full bg-amber-800 text-white rounded-md py-2 hover:bg-amber-900 focus:ring-2 focus:ring-amber-300 transition" >
    Compelete Payment 
    </button>
  </div>
  <div className='max-w-md mx-auto mt-4'>
    <button type='button' onClick={setLocationFromBrowser} className='w-full bg-stone-800 hover:bg-stone-800 text-white py-2 rounded-md'><i class="fa-solid fa-location-dot me-1"></i>Use my current location</button>
    {mapUrl ? <div className='mt-4 overflow-hidden rounded-md'><iframe title='map' src={mapUrl} className='w-full h-48 border-0'></iframe></div> : null}
  </div>
  
  </form>


  </>
}