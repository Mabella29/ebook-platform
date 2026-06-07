import React from 'react'
import {assets} from '../assets/assets'

function Navbar({setToken}) {
    // const handleLogout = ()=>{
    //     setToken("")
    //     localStorage.removeItem('token')
    // }


  return (
      <div className='flex items-center py-2 px-[4%] justify-between'>
          <img className='w-16 h-16' src={assets.logo} alt="" />
          <button
              onClick={()=> setToken('')}
              className='border-2 text-white px-5 py-2 rounded-full bg-gray-600'>Logout</button>
      </div>
  )
}

export default Navbar