import React, { useContext, useEffect, useState } from 'react'
import style from './Home.module.css'
import RecentProducts from './../RecentProducts/RecentProducts';
import CategoriesSlider from '../CategoriesSlider/CategoriesSlider';
import MainSlider from '../MainSlider/MainSlider';
import menuData from '../../data/menu.json'
import { useNavigate } from 'react-router-dom'



export default function Home() {
  const [filters, setFilters] = React.useState({});
  const navigate = useNavigate()

  // Home no longer shows a sidebar; RecentProducts handles filtering via props
  return <>
    <MainSlider/>
    <section className='section lg:max-w-[90%] mx-auto lg:my-8 lg:p-6 rounded-lg bg-gradient-to-r from-amber-50 to-stone-50 lg:h-[500px] flex items-center p-10 ' >
      <div className='flex flex-col md:flex-row sm:flex-col gap-6 lg:items-center mx-auto'>
        <div className='flex-1'>
          <h1 className='text-3xl font-bold text-stone-800'>كرم الشام — طعم الشاورما الحقيقي</h1>
          <p className='mt-3 text-stone-700 w-1/2'>أشهى سندوتشات الشاورما والمأكولات الشامية بمكونات طازجة ونكهة أصيلة. زور فروعنا أو اطلب الآن.</p>
          <p className='mt-3 text-stone-700 w-1/2'>هدفنا تقديم تجربة طعام مميزة لكل زبون مع توصيل سريع وخدمة ممتازة. نحن نحرص على الجودة والنظافة والالتزام بالمواعيد</p>
          <div className='lg:mt-4'>
            <a href='/products' className='inline-block bg-amber-600 py-2 px-4 rounded hover:bg-amber-700 hover:text-white text-white'>تصفح المنيو<i class="fa-solid fa-bars ms-1"></i></a>
          </div>
        </div>
        <div className='w-48 h-48 rounded-lg bg-white shadow-lg flex items-center justify-center overflow-hidden'>
          <img src={import.meta.env.BASE_URL + 'images/shawarmaslider3.avif'} className='w-full h-full object-cover' alt='hero' />
        </div>
        {/* clickable delivery wheel */}
        <div className='ml-4 flex items-center'>
          <button onClick={()=>navigate('/order-status')} title='Order status' className='w-20 h-20 rounded-full bg-rose-600 text-white flex items-center justify-center shadow hover:scale-105 transition'>
            <svg className='w-7 h-7' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
              <circle cx='12' cy='12' r='9' stroke='white' strokeWidth='1' />
              <path d='M12 6v6l4 2' stroke='white' strokeWidth='1.2' strokeLinecap='round' strokeLinejoin='round' />
            </svg>
          </button>
        </div>
      </div>
    </section>
    <div className="text-center text-2xl font-bold mt-5">
<h3>Our Categories</h3>
    </div>
    <CategoriesSlider/>
    <div className='max-w-7xl mx-auto p-4'>
      {/* optional top filters can be added inside RecentProducts or Products page */}
    </div>
    <div className="text-center mb-5">
    <h1 className='text-2xl font-bold'>Welcome to Our Store</h1>
    <p className='text-gray-600'>Discover the best products just for you</p>
  </div>
    <RecentProducts filters={filters} />
  
  </>
}
