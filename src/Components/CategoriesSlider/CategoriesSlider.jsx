import React, { useEffect, useState } from 'react'
import style from './CategoriesSlider.module.css'

import Slider from "react-slick";
import menuData from '../../data/menu.json'
import { Link } from 'react-router-dom'




export default function CategoriesSlider() {

    var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 7,
    slidesToScroll: 2,
    autoplay:false,
    autoplaySpeed:1000,
  };

const categories = Array.isArray(menuData?.categories) ? menuData.categories : [];
  
  return <>
  <div className="w-[90%] mx-auto">
<Slider {...settings} className='slider'>
{categories.map((category, idx)=>
  <Link key={idx} to={`/categories/${encodeURIComponent(category.name)}`} className=' max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm w-1/7 mt-5 p-5 text-center mx-2 block hover:text-black hover:shadow-lg transition hover:scale-105'>
    <img src={(category.items && category.items[0] && category.items[0].image) || ''} className='h-[150px] w-full object-cover rounded-[50%] transition hover:scale-105' alt="" />
    <h4 className='mt-2 text-amber-700'>{category.name}</h4>
    <p><i class="fa-regular fa-square-caret-right text-2xl text-amber-900"></i></p>
  </Link>
)}
    </Slider>
  </div>
    
  
  </>
}
