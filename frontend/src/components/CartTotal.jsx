import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import axios from 'axios';

const CartTotal = () => {

    const {baseUrl,currency, delivery_fee, token} = useContext(ShopContext);
    const [cartData, setCartData] = useState({});

    const fetchCart = async()=>{
        const res = await axios.get(baseUrl + '/api/v1/cart',{headers:{
            Authorization: `Bearer ${token}`
        }});
        if (res.data.success) {
            setCartData(res.data.data);
            
        }
          }

    useEffect(()=>{
        fetchCart();

    },[])

  return (
      <div className='flex justify-end my-20'>
          <div className='w-full sm:w-[450px]'>
              <div className='text-2xl'>
                  <Title text1={'CART'} text2={'TOTAL'} />

              </div>

              <div className='flex flex-col gap-2 mt-2 text-sm'>
                  <div className='flex justify-between'>
                      <p>SubTotal</p>
                      <p>{currency}{cartData.totalPrice}</p>
                  </div>
                  <hr />
                  <div className='flex justify-between'>
                      <p>Shipping Fee</p>
                      <p>{currency}{delivery_fee}</p>
                  </div>
                  <hr />
                  <div className='flex justify-between'>
                      <b>Total</b>
                      <b>{currency}{cartData.totalPrice ? cartData.totalPrice + delivery_fee : 0}</b>
                  </div>
              </div>
          </div>

      </div>
  )
}

export default CartTotal