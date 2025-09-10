import React from 'react'
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';

export default function useProducts() {
   function getProducts(){
    return axios.get('https://ecommerce.routemisr.com/api/v1/products')
  }

// Tanstack for updating apis regularly
let productInfo = useQuery({
  queryKey:["recentProducts"],
  // request name
  queryFn:getProducts,
  // fn to send request

// Devtools

  staleTime:1000000000000000, 
  // وقت معين وبعدين يخلي الداتا قديمة ومش هيفضل يبعت ريكويست جديد ف المدة دي
  // gcTime:4000000,
  // بعد 4 ثواني امسح الريكويست لو خرجت بس
  // select:(data)=>data.data.data, بتخلي الusequery ترجع ال الداتا الفعلية اللي جوة علطول
  // retry:7, بيعيد الريكويست عدد مرات لو جاب ايرور
  // retryDelay:3000, مدة بين الاعادة
  // refetchInterval:30000, بيعمل ابديت للداتا من الباك كل وقت معين
  // refetchIntervalInBackground:true, بيعمله حتى لو دخلت ويندو تانية
  // refetchOnWindowFocus:true, بيعمله وهي الداتا قديمةstale


});

return productInfo;
}
