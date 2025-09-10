import React from 'react'
import { Link } from 'react-router-dom'
import menuData from '../../data/menu.json'

export default function Categories() {
  const categories = Array.isArray(menuData?.categories) ? menuData.categories : [];

  return <>
  
    <div className="text-center text-2xl font-bold mt-5 text-stone-800 heading">
<h3>Our Categories</h3>
    </div>
    <div className="w-[90%] lg:ml-auto mx-auto row">
      {categories.map((category, idx) => (
        <Link key={idx} to={`/categories/${encodeURIComponent(category.name)}`} className=" max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm w-full mt-5 p-5 text-center mx-2 block hover:text-black hover:shadow-lg transition hover:scale-105 flex items-center p-5 gap-3">
          <div className="img w-full"><img src={(category.items && category.items[0] && category.items[0].image) || ''} alt="" className='image h-[130px] w-[80%] object-cover rounded-[50%] transition hover:scale-105 mx-auto'/></div>
          <div className="font-semibold text-lg mt-2 text-amber-700">{category.name}</div>
          <div className="text-sm text-gray-500 mt-2">{(category.items || []).length} منتج</div>
          <p><i class="fa-regular fa-square-caret-right text-2xl text-amber-900"></i></p>
        </Link>
      ))}
    </div>
  </>
}
