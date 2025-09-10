import { createContext, useEffect, useState } from "react";

export const WishlistContext = createContext();

export default function WishlistContextProvider({ children }){
  const [wishlist, setWishlist] = useState(()=>{
    try{
      const raw = localStorage.getItem('wishlist');
      return raw ? JSON.parse(raw) : [];
    }catch(e){
      return [];
    }
  });

  function persist(list){
    try{ localStorage.setItem('wishlist', JSON.stringify(list)); }catch(e){ console.error(e); }
  }

  function addToWishlist(item){
    // toggle: if exists remove, otherwise add with qty 1
    const exists = wishlist.find(i => i.id === item.id);
    let newList;
    if(exists){
      newList = wishlist.filter(i => i.id !== item.id);
      setWishlist(newList);
      persist(newList);
      return Promise.resolve({ data: { status: 'removed', data: { items: newList } } });
    }
    const toAdd = { ...item, qty: 1 };
    newList = [...wishlist, toAdd];
    setWishlist(newList);
    persist(newList);
    return Promise.resolve({ data: { status: 'success', data: { items: newList } } });
  }

  function removeFromWishlist(id){
    const newList = wishlist.filter(i => i.id !== id);
    setWishlist(newList);
    persist(newList);
    return Promise.resolve({ data: { status: 'success', data: { items: newList } } });
  }

  function updateWishlistQuantity(id, qty){
    let newList = wishlist.map(i => i.id === id ? { ...i, qty } : i).filter(i => (i.qty || 0) > 0);
    setWishlist(newList);
    persist(newList);
    return Promise.resolve({ data: { status: 'success', data: { items: newList } } });
  }

  function getWishlist(){
    return Promise.resolve({ data: { status: 'success', data: { items: wishlist } } });
  }

  function getItemQuantity(id){
    const found = wishlist.find(i => i.id === id);
    return found ? (found.qty || 0) : 0;
  }

  useEffect(()=>{
    // keep derived counters if needed
  }, [wishlist]);

  const numWishlistItems = wishlist.reduce((s,i) => s + (i.qty || 1), 0);

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, updateWishlistQuantity, getWishlist, getItemQuantity, numWishlistItems }}>
      {children}
    </WishlistContext.Provider>
  )
}
