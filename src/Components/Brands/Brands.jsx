import React from 'react'

const branches = [
  { city: 'القاهرة', locations: [
    '71 شارع عباس العقاد، مدينة نصر',
    '22 شارع مكرم عبيد، مدينة نصر',
    '9 شارع 26 يوليو، مدينة نصر'
  ]},
  { city: 'المهندسين', locations: [
    '26 شارع 26 يوليو، المهندسين، الجيزة',
    '14 شارع جامعة الدول العربية، المهندسين، الجيزة'
  ]},
  { city: 'الاسكندرية', locations: [
    'سموحة، دوران فيكتور عمانويل',
    'المنتزه، أمام قصر المنتزه'
  ]},
  { city: 'الجيزة', locations: [
    'شارع الملك فيصل، فيصل',
    '97 هـ حدائق الاهرام'
  ]},
  { city: 'المنصورة', locations: [
    '32 شارع الجمهورية، المنصورة',
    'شارع الترعة، المنصورة'
  ]},
]

export default function Brands(){
  return (
    <>
    <div className='section max-w-full h-[100vh] mx-auto p-6'>
      <h2 className='heading text-2xl font-bold text-stone-800 mb-4 text-center'>Our Branshes</h2>
      <p className='text-stone-700 mb-6 text-center'>أدناه بعض العناوين المميزة للفروع في المحافظات — للمزيد راجع موقع الفروع.</p>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        {branches.map(b => (
          <div key={b.city} className='p-4 border rounded-lg shadow-sm bg-amber-50'>
            <h3 className='font-semibold text-amber-700 mb-2'>{b.city}</h3>
            <ul className='text-stone-600 list-disc ps-5'>
              {b.locations.map((loc, idx) => <li key={idx} className='mb-1'>{loc}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
</>
  )
}
