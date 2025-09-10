import axios from "axios";
import { createContext, useEffect, useState } from "react";



export let CartContext=createContext();

export default function CartContextProvider(props){

    let headers={
                    token:localStorage.getItem("userToken"),
                    // cart of spesific user
                    // wrap on whole app cause most apis need headers of specific user
                }
 const [cartId, setcartId] = useState(0);
 const [numCartItems, setnumCartItems] = useState(0);
 const [localCart, setLocalCart] = useState(()=>{
         try{
             const raw = localStorage.getItem('localCart');
             return raw ? JSON.parse(raw) : [];
         }catch(e){
             return [];
         }
 });

// lastOrder holds the most recently placed order's cart snapshot
const [lastOrder, setLastOrder] = useState(() => {
    try{
        const raw = localStorage.getItem('lastOrder');
        return raw ? JSON.parse(raw) : null;
    }catch(e){
        return null;
    }
});

function persistLastOrder(order){
    try{
        if(order === null){
            localStorage.removeItem('lastOrder');
        } else {
            localStorage.setItem('lastOrder', JSON.stringify(order));
        }
    }catch(e){
        console.error('Failed to persist lastOrder', e);
    }
}

function recordOrder(order){
    setLastOrder(order);
    persistLastOrder(order);
}


    function persistLocalCart(cart){
        try{
            localStorage.setItem('localCart', JSON.stringify(cart));
        }catch(e){
            console.error('Failed to persist localCart', e);
        }
    }

    function clearLocalCart(){
        try{
            setLocalCart([]);
            persistLocalCart([]);
            setnumCartItems(0);
        }catch(e){
            console.error('Failed to clear localCart', e);
        }
    }

    function addProductToCard(product){
        // if product is an object (local menu item), handle locally
        if (product && typeof product === 'object' && !product.apiId) {
            // product should include id, name, price, image
            const existing = localCart.find(i => i.id === product.id);
            let newCart;
            if (existing) {
                newCart = localCart.map(i => i.id === product.id ? { ...i, qty: (i.qty || 1) + 1 } : i);
            } else {
                newCart = [...localCart, { ...product, qty: 1 }];
            }
            setLocalCart(newCart);
            persistLocalCart(newCart);
            // update numCartItems (sum qty)
            const total = newCart.reduce((s, it) => s + (it.qty || 1), 0);
            setnumCartItems(total);
            // normalize response shape to match server cart (products + totalCartPrice)
            const products = newCart.map(item => ({
                product: { id: item.id, imageCover: item.image || item.imageCover, title: item.name || item.title },
                count: item.qty || 1,
                price: item.price || 0,
            }));
            const totalCartPrice = products.reduce((s, p) => s + (p.price * p.count), 0);
            return Promise.resolve({ data: { status: 'success', data: { products, totalCartPrice } } });
        }

        // otherwise assume remote API productId (string/number)
        return axios.post("https://ecommerce.routemisr.com/api/v1/cart",
            {
                productId: product,
            },
            {
                headers,
            }
        )
        .then((res)=>res)
        .catch((err)=>{
            return { error: true, message: err?.response?.data?.message || 'Unknown error', status: err?.response?.status };
        });
    }

    function getLoggedUserCart() {
        // If we have localCart items, return them as the current cart
        if (Array.isArray(localCart) && localCart.length > 0) {
            const products = localCart.map(item => ({
                product: {
                    id: item.id,
                    imageCover: item.image || item.imageCover,
                    title: item.name || item.title,
                },
                count: item.qty || 1,
                price: item.price || 0,
            }));
            const totalCartPrice = products.reduce((s, p) => s + (p.price * p.count), 0);
            // update counts
            const total = localCart.reduce((s, it) => s + (it.qty || 1), 0);
            setnumCartItems(total);
            return Promise.resolve({ data: { status: 'success', data: { products, totalCartPrice } } });
        }

        return axios.get("https://ecommerce.routemisr.com/api/v1/cart", { headers })
            .then((res) => 
            {
                // console.log(res.data.numOfCartItems);
                setnumCartItems(res.data.numOfCartItems);
                setcartId(res.data.data._id);
                return res
                
            }
            )
            .catch((err) => {
                return { error: true, message: err?.response?.data?.message || 'Unknown error', status: err?.response?.status };
            });
    }

    function updateCartQuantity(productId,newCount) {
        // handle local cart update
        if (typeof productId === 'string' && Array.isArray(localCart) && localCart.some(i => i.id === productId)){
            let newCart = localCart.map(i => i.id === productId ? { ...i, qty: newCount } : i).filter(i => i.qty > 0);
            setLocalCart(newCart);
            persistLocalCart(newCart);
            const total = newCart.reduce((s, it) => s + (it.qty || 1), 0);
            setnumCartItems(total);
            // normalize to products + totalCartPrice
            const products = newCart.map(item => ({ product: { id: item.id, imageCover: item.image || item.imageCover, title: item.name || item.title }, count: item.qty || 1, price: item.price || 0 }));
            const totalCartPrice = products.reduce((s, p) => s + (p.price * p.count), 0);
            return Promise.resolve({ data: { status: 'success', data: { products, totalCartPrice } } });
        }

        return axios.put(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, { count: newCount }, { headers })
            .then((res) => res)
            .catch((err) => {
                return { error: true, message: err?.response?.data?.message || 'Unknown error', status: err?.response?.status };
            });
    }

function deleteCartItem(productId) {
    // handle local cart delete
    if (typeof productId === 'string' && Array.isArray(localCart) && localCart.some(i => i.id === productId)){
        const newCart = localCart.filter(i => i.id !== productId);
        setLocalCart(newCart);
        persistLocalCart(newCart);
        const total = newCart.reduce((s, it) => s + (it.qty || 1), 0);
        setnumCartItems(total);
    const products = newCart.map(item => ({ product: { id: item.id, imageCover: item.image || item.imageCover, title: item.name || item.title }, count: item.qty || 1, price: item.price || 0 }));
    const totalCartPrice = products.reduce((s, p) => s + (p.price * p.count), 0);
    return Promise.resolve({ data: { status: 'success', data: { products, totalCartPrice } } });
    }

    return axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, { headers })
    .then((res) => res)
            .catch((err) => {
                return { error: true, message: err?.response?.data?.message || 'Unknown error', status: err?.response?.status };
            });
}

function checkout(cartId,url,formData) {
    return axios.post(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${url}`
        ,{shippingAddress:formData}
        , { headers })

        .then((res) => res)
        .catch((err) => err
        //     {
        //     return { error: true, message: err?.response?.data?.message || 'Unknown error', status: err?.response?.status };
        // }
    );
}

useEffect(() => {
    getLoggedUserCart();
}, []);

    function getItemQuantity(productId){
        const found = Array.isArray(localCart) && localCart.find(i => i.id === productId);
        return found ? (found.qty || 0) : 0;
    }

    return <CartContext.Provider value={{
        addProductToCard,getLoggedUserCart,updateCartQuantity,deleteCartItem,checkout,cartId,numCartItems,setnumCartItems, localCart, getItemQuantity
    , clearLocalCart
    , lastOrder, recordOrder
    }}>
        {/* value attr for using the addProductToCard function on any place */}
        {props.children}
    </CartContext.Provider>
}