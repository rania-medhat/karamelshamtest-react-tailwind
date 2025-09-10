import React from 'react'
import style from './MainSlider.module.css';

import Slider from "react-slick";

const BASE = import.meta.env.BASE_URL || '/';
const slide1 = BASE + 'images/slider-image-1.jpeg';
const slide2 = BASE + 'images/slider-image-2.jpeg';
const slide3 = BASE + 'images/shawarmaslider1.avif';
const slide4 = BASE + 'images/shawarmaslider2.avif';
const slide5 = BASE + 'images/shawarmaslider3.avif'

export default function MainSlider() {

      var settings = {
      fade: true,
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay:true,
    autoplaySpeed:1500,
    waitForAnimate: false
  };
  
  return <>
    
{/* hero slider full viewport height */}


  <div className="w-100 h-[100vh]">
  <Slider {...settings} className='w-100 h-[80vh]'>
    <div><img src={slide5} alt="" className='w-full h-[100vh] object-cover' /></div>
    <div><img src={slide4} alt="" className='w-full h-[100vh] object-cover' /></div>
    <div><img src={slide3} alt="" className='w-full h-[100vh] object-cover' /></div>
    </Slider>
    </div>



  {/* <div className="w-1/4">
    <img src={slide1} alt="" className='w-full h-[200px] object-cover' />
    <img src={slide2} alt="" className='w-full h-[200px] object-cover' />
  </div> */}
{/* </div> */}
  </>
}
