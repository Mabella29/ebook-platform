import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import {toast } from 'react-toastify';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import {useNavigate} from 'react-router-dom'
import CartTotal from '../components/CartTotal';

function Cart() {
  const {baseUrl,token,setToken,books,currency,fetchCartCount, delivery_fee} = useContext(ShopContext);
  const [cartData,setCartData] = useState({});
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();

  const fetchCart = async () =>{
    try {
      const response = await axios.get(baseUrl + '/api/v1/cart',{headers:{
        Authorization: `Bearer ${token}`
      }});

      if (response.data.success) {
        setCartData(response.data.data); 
      }
      
    } catch (error) {
      
    }
  }

  const updateQuantity = async (bookId,quantity)=>{
    const res = await axios.put(
      baseUrl + `/api/v1/cart/items/${bookId}`,
      {quantity},
      {
      headers:{
        Authorization: `Bearer ${token}`
      }
    })

    if (res.data.success) {
      setQuantity(res.data.data.quantity);
      fetchCart();
      fetchCartCount();
      
    }
  }

  const removeItem = async(bookId)=>{
    try {
      const response = await axios.delete(baseUrl + `/api/v1/cart/items/${bookId}`,{
        headers:{
          Authorization: `Bearer ${token}`
        }
      }
      )
      if (response.data.success) {
        fetchCart();
        fetchCartCount();
        toast.success('Item removed successfully')
        
      }
      
    } catch (error) {
      console.log(error);
      
    }

  }

  // useEffect(()=>{
  //   fetchCart();

  // },[])

   useEffect(()=>{
    if(token) fetchCart();
    },[]);

  return (
    <div className='border-t pt-14'>
      <div className='text-2xl mb-3'>
        <Title text1={'YOUR'} text2={'CART'} />
      </div>

      <div className=''>
        {
          cartData.items && cartData.items.map((item, index) => {
            const image = item.imageUrl;

            return (
              <div key={index} className='py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4'>
                <div className='flex items-start gap-6'>
                  <img className='w-16 sm:w-20' src={image} alt='' />

                  <div>
                    <p className='text-sm sm:text-lg font-medium'>{item.bookName}</p>

                    <div className='flex items-center gap-5 mt-2'>
                      <p>{currency}{item.currentPrice}</p>

                    </div>
                  </div>

                </div>
                <input value={item.quantity} onChange={(e) => updateQuantity(item.cartItemId, e.target.value)} className='border max-w-10 sm:max-w-20 px-1 sm:px-2 py-1' type="number" min={1} />
                <img onClick={() => removeItem(item.cartItemId)} className='w-4 mr-4 sm:w-5 cursor-pointer' src={assets.bin} alt='' />
              </div>)
          })
        }
      </div>

     
        <CartTotal/>

          <div className='w-full text-end'>
            <button onClick={()=>navigate('/checkout')} className='bg-black text-white text-sm my-8 px-8 py-3'>PRECEED TO CHECKOUT</button>
          </div>
        </div>
    
  )
}

export default Cart