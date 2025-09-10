import React, { useContext, useState } from 'react'
import style from './Navbar.module.css'
const BASE = import.meta.env.BASE_URL || '/';
const logo = BASE + 'images/freshcart-logo.svg'
const karamelsham = BASE + 'images/darkKaramElsham.jpeg'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { UserContext } from '../../Context/userContext'
import { Navigate} from "react-router-dom";
import { CartContext } from '../../Context/CartContext'
import { WishlistContext } from '../../Context/WishlistContext'
import { useNavigate } from 'react-router-dom'



export default function Navbar() {
  let {userLogin,setuserLogin}=useContext(UserContext)
  let navigate=useNavigate()
  const location = useLocation();
  const hidePageLinks = location.pathname && location.pathname.toLowerCase().includes('login');
  const [q, setQ] = React.useState('');
  const [isOpen, setIsOpen] = useState(false);
  let {numCartItems,setnumCartItems}=useContext(CartContext)
  let { wishlist, numWishlistItems } = useContext(WishlistContext)
  // const location = useLocation();
// const appearLogout = ["/home", "/courses", "/categories","/About_Us","/cart","/notifications"].includes(location.pathname);
function signout(){
  localStorage.removeItem("userToken");
  setuserLogin(null);
  navigate("/login")
}

function submitSearch(e){
  e.preventDefault();
  if(q && q.trim().length>0){
    navigate(`/products?q=${encodeURIComponent(q)}`);
  }
}

  return <>

<nav className="z-[100] bg-[#5b2f16]         fixed top-0 left-0 right-0 border-gray-200 text-white shadow-md">
    <div className="flex flex-wrap justify-center lg:justify-between gap-3 items-center mx-auto max-w-screen-xl p-4">
      <div className='flex items-center gap-5'>
      <Link to="/home" className="flex items-center space-x-3 rtl:space-x-reverse">
            <img src={karamelsham} width={"60px"} className="h-13" alt="Flowbite Logo" />
        </Link>
  {userLogin!=null && !hidePageLinks ?<>

<div onClick={() => setIsOpen(true)} className="flex lg:hidden text-white hover:text-amber-400 focus:text-white">
            <button
              type="button"
              className="ms-2 hover:bg-transparent focus:bg-transparent bg-transparent hover:ring-1 text-white hover:text-amber-400 focus:text-white focus:ring-1 p-2.5"
            >
              <span className="sr-only">Open ext menu</span>
              <svg
                className="size-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                aria-hidden="true"
                data-slot="icon"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            </button>
          </div>

          <ul className='hidden lg:flex lg:gap-3'>
          <li><Link className='hover:text-amber-400' to="/home">Home</Link></li>
          <li><Link className='hover:text-amber-400 relative' to="Cart"><i class="fa-solid fa-cart-shopping me-1"></i>Cart <div className='absolute top-[-13px] right-[-13px] size-5 bg-yellow-600 text-white rounded-full flex justify-center items-center'>{numCartItems}</div></Link></li>
          <li><Link className='hover:text-amber-400' to="Products">Menu</Link></li>
          <li><Link className='hover:text-amber-400' to="Categories">Categories</Link></li>
          <li><Link className='hover:text-amber-400' to="Brands">Branshes</Link></li>
          <li><Link className='hover:text-amber-400' to="Contact">Contact</Link></li>
          <li><Link className='hover:text-amber-400 relative' to="/wishlist"><i className='fa-solid fa-heart text-rose-500 me-1'></i>Wishlist <div className='absolute top-[-13px] right-[-13px] size-5 bg-yellow-600 text-white rounded-full flex justify-center items-center'>{numWishlistItems}</div></Link></li>
        </ul>
        </>:
        null
        }
      </div>

            <div className='flex gap-4 items-center'>
              {userLogin!=null?
<>
<form onSubmit={submitSearch} className="hidden lg:flex items-center">
                <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search..." className="px-3 py-1 rounded-l border text-stone-900" />
                <button className="bg-amber-700 text-white px-3 rounded-l h-full hover:bg-[#5b2f16]       "><i class="fa-solid fa-magnifying-glass"></i></button>
              </form>
<div className="hidden lg:flex lg:items-center space-x-6 rtl:space-x-reverse">
            <ul className='flex gap-4'>
            <li><i className='fab hover:text-amber-400 fa-facebook'></i></li>
            <li><i className='fab hover:text-amber-400 fa-youtube'></i></li>
            <li><i className='fab hover:text-amber-400 fa-instagram'></i></li>
            <li><i className='fab hover:text-amber-400 fa-linkedin'></i></li>
            <li><i className='fab hover:text-amber-400 fa-twitter'></i></li>
            </ul>
            </div>

              <NavLink to={"login"} onClick={signout} className="hidden ms-3 lg:block rounded-lg  font-medium hover:text-amber-400 focus:text-white">
              Log Out <i class="fa-solid fa-right-from-bracket"></i>
            </NavLink>
            
            </>
            :
              <>
              <NavLink to={'/'} className="hidden ms-3 lg:block rounded-lg  font-medium hover:text-amber-400 focus:text-white">
              Register
            </NavLink>
              <NavLink to={'/login'} className=" font-medium">
              <span aria-hidden="true" className="hidden ms-3 lg:block rounded-lg  font-medium hover:text-amber-400 focus:text-white">Login</span>
            </NavLink>
            </>
            }
            </div>
             <div
          className={isOpen && userLogin ? "lg:hidden" : "hidden"}
          role="dialog"
          aria-modal="true"
        >
          {/* Background backdrop, show/hide based on slide-over state. */}
          <div className="fixed inset-0 z-50 bg-slate-300" />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-ext-600/10 bg-[#5b2f16]         text-white">
            <div className="flex items-center justify-between ">
              <NavLink to={'/home'} className="-m-1.5 p-1.5">
                <span className="sr-only">Your Company</span>
               <img src={karamelsham} width={"60px"} className="h-13 mb-5" alt="Flowbite Logo" />
              </NavLink>
              <button
                onClick={() => setIsOpen(false)}
                type="button"
                className="-m-2.5 hover:bg-transparent focus:bg-transparent bg-transparent hover:ring-1 hover:ring-white text-white focus:text-white focus:ring-white focus:ring-1 p-2.5"
              >
                <span className="sr-only">Close menu</span>
                <svg
                  className="size-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  aria-hidden="true"
                  data-slot="icon"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18 18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-ext-500/10">
      {userLogin!=null && !hidePageLinks ?<>
      <ul className='flex-column gap-5 mb-5'>
              <li><Link className='text-white hover:text-amber-400 focus:text-white' to="/home">Home</Link></li>
              <li><Link className='hover:text-amber-400 relative' to="Cart"><i class="fa-solid fa-cart-shopping me-1"></i>Cart <div className='absolute top-[0px] right-[-30px] size-5 bg-yellow-600 text-white rounded-full flex justify-center items-center'>{numCartItems}</div></Link></li>
              <li><Link className='text-white hover:text-amber-400 focus:text-white' to="Products">Menu</Link></li>
              <li><Link className='text-white hover:text-amber-400 focus:text-white' to="Categories">Categories</Link></li>
              <li><Link className='text-white hover:text-amber-400 focus:text-white' to="Brands">Branshes</Link></li>
              <li><Link className='text-white hover:text-amber-400 focus:text-white' to="Contact">Contact</Link></li>
              <li><Link className='text-white hover:text-amber-400 focus:text-white relative' to="/wishlist"><i className='fa-solid fa-heart text-rose-500 me-1'></i>Wishlist <div className='absolute top-[0px] right-[-30px] size-5 bg-yellow-600 text-white rounded-full flex justify-center items-center'>{numWishlistItems}</div></Link></li>
            </ul>
    <div>
        <form onSubmit={submitSearch} className="flex items-center max-w-sm mx-auto mt-5 mb-5">   
  <label htmlFor="simple-search" className="sr-only">Search</label>
  <div className="relative w-full">
    <input value={q} onChange={e=>setQ(e.target.value)} type="text" id="simple-search" className="bg-stone-50  text-stone-900 text-sm  focus:border-none focus:outline-none focus:ring-1 focus:ring-yellow block w-full ps-3 p-2.5 " placeholder="Search..." />
  </div>
  <button type="submit" className="-ms-1 p-3 text-sm font-medium text-white bg-amber-700  border-none hover:bg-[#5b2f16]        focus:bg-[#5b2f16]        inset-ring-1 focus:outline-none  hover:ring-1 hover:ring-yellow">
    <i class="fa-solid fa-magnifying-glass"></i>
  </button>
</form>
        </div>
                <div className="flex items-center space-x-6 rtl:space-x-reverse">
            <ul className='flex gap-5 my-5'>
            <li><i className='fab text-white hover:text-amber-400 focus:text-white fa-facebook'></i></li>
            <li><i className='fab text-white hover:text-amber-400 focus:text-white fa-youtube'></i></li>
            <li><i className='fab text-white hover:text-amber-400 focus:text-white fa-instagram'></i></li>
            <li><i className='fab text-white hover:text-amber-400 focus:text-white fa-linkedin'></i></li>
            <li><i className='fab text-white hover:text-amber-400 focus:text-white fa-twitter'></i></li>
            </ul>
            </div>
</>:null}
                
                <div className="py-6">
                <div>
            {userLogin!=null?
            
              <NavLink to={"/login"} onClick={signout} className=" ms-3 lg:block rounded-lg  font-medium hover:text-amber-400 focus:text-white">
              Log Out<i class="fa-solid fa-right-from-bracket"></i>
            </NavLink>
            :
            <>
            <NavLink to={'/'} className=" ms-3 lg:block rounded-lg  font-medium hover:text-amber-400 focus:text-white">
              Register
            </NavLink>
            <NavLink to={"login"} className=" font-medium ms-5">
              <span aria-hidden="true" className=" ms-3 lg:block rounded-lg  font-medium hover:text-amber-400 focus:text-white">Login</span>
            </NavLink>
            </>}

            </div>
                </div>
              </div>
            </div>
          </div>
        </div>    
        </div>
</nav>


  // </>
}
