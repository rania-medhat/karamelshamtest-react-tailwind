import React, { useContext } from 'react'
import { useState } from 'react';
import style from './Register.module.css'
import{useFormik} from "formik";
import axios from"axios";
import {Link, useNavigate} from "react-router-dom";
import * as yup from "yup";
import { UserContext } from '../../Context/userContext';
const BASE = import.meta.env.BASE_URL || '/';
const karamelsham = BASE + 'images/karamelsham.jpeg'



export default function Register() {
  let{userLogin,setuserLogin}=useContext(UserContext)
  const navigate = useNavigate();
  const[ApliError,setApliError]=useState("")
  const[isLouding,setisLouding]=useState(false)

  function handleRegister(values){

    // // call api

    setisLouding(true)
    axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup",values)
    .then((res)=>{
      setisLouding(true)
      if(res.data.message=="success"){
         localStorage.setItem("userToken",res.data.token)
         // persist the registered name for later use (e.g., prefill payment form)
         try{ localStorage.setItem('userName', values.name || formik.values?.name || '') }catch(e){}
         setuserLogin(res.data.token)
         navigate("/login")
        
        }
      
    })
    .catch((res)=>{
      setisLouding(false)
      setApliError(res.response.data.message)
    });
  }
    // console.log(data);
    // if(data.message=="success"){
    //   navigate("/");
    // }
    // else{
    //   alert("Registration Failed");
    // }
  
  // yup validation
  let validationSchema=yup.object().shape({
    name:yup.string()
    .min(3,"min length is 3")
    .max(10,"max length is 10")
    .required("name is required"),
    email:yup.string()
    .email("invalid email")
    .required("email is required"),
    password:yup.string()
    .min(6,"min length is 6")
    .required("password is required"),
    rePassword:yup.string()
    .required("rePassword is required")
    .oneOf([yup.ref('password')],"password not match"),
    phone:yup.string()
    .required("phone is required")
    .matches(/^01[1250][0-9]{8}$/,"phone not valid"),
  });
  // manual validation
  // function myValidation(values){
  //   let errors = {};
  //   if(values.name==""){
  //     errors.name = "Name is required";
  //   } else if(!/^[a-zA-Z]{3,10}$/.test(values.name)){
  //     errors.name = "Name must be between 3 and 10 characters long and must contains capital letters";
  //   }

  //   if(values.phone==""){
  //     errors.phone = "Phone is required";
  //   }
  //   else if(!/^01[1250][0-9]{8}$/.test(values.phone)){
  //     errors.phone = "Phone must be valid";
  //   }
  //   return errors;
  // }
  
  let formik = useFormik({
    initialValues:{
      name: "",
      email:"",
      password:"",
      rePassword:"",
      phone:"",
    },
    validationSchema:validationSchema,
    // validate:myValidation,
    onSubmit:handleRegister,
  });

  return <>
  <div className="heading img w-[100px] mx-auto"><img className='w-full' src={karamelsham} alt="" /></div>
  {ApliError?<div className='w-1/2 mx-auto bg-amber-600 text-white font-bold rounded-lg p-3'>{ApliError}</div>:null}
  <h2 className='font-bold text-2xl text-center my-4 text-amber-700'>Register Now</h2>
    <form onSubmit={formik.handleSubmit} className="max-w-md mx-auto bg-amber-50 p-6 rounded-lg shadow-md border border-amber-100">
  <div className="relative z-0 w-full mb-5 group">
      <input type="text" name="name"
      value={formik.values.name}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      id="name" className="block py-2.5 px-0 w-full text-sm text-stone-800 bg-transparent border-0 border-b-2 border-amber-200 appearance-none focus:outline-none focus:ring-0 focus:border-amber-600 peer" placeholder=" " required />
      <label htmlFor="name" className="peer-focus:font-medium left-0 absolute text-sm text-stone-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-amber-700 peer-focus:dark:text-amber-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"><i class="fa-solid fa-file-signature me-1"></i>Enter your Name
      </label>
      {formik.errors.name && formik.touched.name? <div className="p-4 mb-4 text-sm text-amber-900 bg-amber-100 rounded-lg" role="alert">
        <span className="font-medium">{formik.errors.name}</span>
      </div> :null}
  </div>
  <div className="relative z-0 w-full mb-5 group">
      <input type="email" name="email"
      value={formik.values.email}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      id="email" className="block py-2.5 px-0 w-full text-sm text-stone-800 bg-transparent border-0 border-b-2 border-amber-200 appearance-none focus:outline-none focus:ring-0 focus:border-amber-600 peer" placeholder=" " required />
      <label htmlFor="email" className="peer-focus:font-medium left-0 absolute text-sm text-stone-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-amber-700 peer-focus:dark:text-amber-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"><i class="fa-solid fa-envelope me-1"></i>Enter your Email</label>
      {formik.errors.email && formik.touched.email? <div className="p-4 mb-4 text-sm text-amber-900 bg-amber-100 rounded-lg" role="alert">
        <span className="font-medium">{formik.errors.email}</span>
      </div> :null}
  </div>
  <div className="relative z-0 w-full mb-5 group">
      <input type="password" name="password"
      value={formik.values.password}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      id="password" className="block py-2.5 px-0 w-full text-sm text-stone-800 bg-transparent border-0 border-b-2 border-amber-200 appearance-none focus:outline-none focus:ring-0 focus:border-amber-600 peer" placeholder=" " required />
      <label htmlFor="password" className="peer-focus:font-medium left-0 absolute text-sm text-stone-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-amber-700 peer-focus:dark:text-amber-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"><i class="fa-solid fa-lock me-1"></i>Enter your Password</label>
      {formik.errors.password && formik.touched.password? <div className="p-4 mb-4 text-sm text-amber-900 bg-amber-100 rounded-lg" role="alert">
        <span className="font-medium">{formik.errors.password}</span>
      </div> :null}
  </div>
  <div className="relative z-0 w-full mb-5 group">
      <input type="password" name="rePassword"
      value={formik.values.rePassword}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      id="rePassword" className="block py-2.5 px-0 w-full text-sm text-stone-800 bg-transparent border-0 border-b-2 border-amber-200 appearance-none focus:outline-none focus:ring-0 focus:border-amber-600 peer" placeholder=" " required />
      <label htmlFor="rePassword" className="peer-focus:font-medium left-0 absolute text-sm text-stone-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-amber-700 peer-focus:dark:text-amber-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"><i class="fa-solid fa-lock me-1"></i>Enter your rePassword</label>
      {formik.errors.rePassword && formik.touched.rePassword? <div className="p-4 mb-4 text-sm text-amber-900 bg-amber-100 rounded-lg" role="alert">
        <span className="font-medium">{formik.errors.rePassword}</span>
      </div> :null}
  </div>
  <div className="relative z-0 w-full mb-5 group">
      <input type="tel" name="phone"
      value={formik.values.phone}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      id="phone" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-emerald-600 peer" placeholder=" " required />
      <label htmlFor="phone" className="peer-focus:font-medium left-0 absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-emerald-600 peer-focus:dark:text-emerald-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"><i class="fa-solid fa-phone me-1"></i>Enter your phone</label>
      {formik.errors.phone && formik.touched.phone? <div className="p-4 mb-4 text-sm text-red-800 rounded-lg " role="alert">
        <span className="font-medium">{formik.errors.phone}</span>
      </div> :null}
  </div>
  <div className='flex gap-4 items-center'>
  <button type="submit" className="text-stone-900 bg-amber-600 hover:bg-amber-700 focus:ring-4 focus:outline-none focus:ring-amber-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center">
    {isLouding? <i className='fas fa-spinner fa-spin'></i>:"Signup"}
    </button>
    <Link to={"/login"}><span className='text-amber-700 underline'>Do you have an account? Login Now</span></Link>
  </div>
  
  </form>


  </>
}
