import React, { useContext, useState } from 'react'
import {assets} from '../assets/assets'
import { NavLink ,Link, useNavigate} from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';

function Navbar() {

  const[visible, setVisible] = useState(false);
  const {setShowSearch, cartCount, token, setToken,setcartItems} = useContext(ShopContext);
  const navigate = useNavigate();

  const logout = ()=>{
    localStorage.removeItem('token');
    setToken('');
    setcartItems({});
    navigate('/login')

  }

  return (
    <div className='flex items-center justify-between py-5 font-medium'>
      <Link to='/'>
        <img className='w-20' src={assets.LoGO} alt='logo' />
      </Link>

      <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
        <NavLink to="/" className='flex flex-col items-center gap-1'>
          <p>HOME</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>

        <NavLink to="/collections" className='flex flex-col items-center gap-1'>
          <p>CATEGORY</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>

        <NavLink to="/about" className='flex flex-col items-center gap-1'>
          <p>ABOUT</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>

        <NavLink to="/contact" className='flex flex-col items-center gap-1'>
          <p>CONTACT</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
      </ul>

      <div className='flex items-center gap-6'>
        <img onClick={() => { setShowSearch(true); navigate('/collections') }} src={assets.search_icon} alt="" className='w-5 cursor-pointer' />

        <div className='group relative'>
          <img onClick={() => token ? null : navigate('/login')} src={assets.profile} alt="" className='w-5 cursor-pointer' />
          {
            token &&
            <div className='group-hover:block hidden absolute right-0 pt-4'>
              <div className='flex flex-col gap-2 w-36 py-3 px-5 text-gray-500 bg-slate-100 rounded'>
                <p className='cursor-pointer hover:text-black'>My Profile</p>
                <p onClick={()=> navigate('/orders')} className='cursor-pointer hover:text-black'>Orders</p>
                <p onClick={logout} className='cursor-pointer hover:text-black'>Logout</p>
              </div>

            </div>
          }
        </div>

        <Link to='/cart' className='relative'>
          <img src={assets.shopping_cart} alt="" className='w-5 min-w-5' />
          <p className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white rounded-full aspect-square text-[8px]'>
            {cartCount}
          </p>
        </Link>
        <img onClick={() => setVisible(true)} src={assets.menu_icon} alt="" className='w-5 cursor-pointer sm:hidden' />

      </div>

      <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
        <div className='flex flex-col text-gray-600'>
          <div onClick={() => setVisible(false)} className='flex items-center gap-4 p-3 cursor-pointer'>
            <img src={assets.dropdown} alt="" className='h-4 rotate-90' />
            <p>Back</p>
          </div>

          <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to='/'>HOME</NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to='/collections'>CATEGORY</NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to='/about'>ABOUT</NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to='/contact'>CONTACT</NavLink>

        </div>

      </div>
    </div>
  )
}

export default Navbar