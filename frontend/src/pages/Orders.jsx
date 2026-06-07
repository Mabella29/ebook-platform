import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title';
import axios from 'axios';
import { toast } from 'react-toastify';
import { assets } from '../assets/assets';

const Orders = () => {
    const {currency, baseUrl, token} = useContext(ShopContext);
    const [orders, setOrders] = useState([]);

    const fetchOrders = async()=>{
        const res = await axios.get(baseUrl + '/api/v1/orders',{headers:{
            Authorization:`Bearer ${token}`
        }})

        if (res.data) {
            setOrders(res.data);
            toast.success(res.data.message);
            
        }
    }

    useEffect(()=>{
        if (token) {
             fetchOrders();
            
        }
    },[token])

  return (
      <div className='border-t pt-16'>
          <div className='text-2xl'>
              <Title text1={'MY'} text2={'ORDERS'} />

          </div>

          <div>
              {
                  orders.map((item, index) => (

                      <div key={index} className='py-4 border-b text-gray-700 grid grid-cols-[1fr_1fr_1fr] items-center gap-4'>
                          <div className='flex flex-col gap-4'>
                              {item.data.items.map((book, i) => (
                                  <div className='flex items-start gap-6 text-sm' key={i}>
                                      <img src={book.imageUrl} alt="" className='w-16 sm:w-20' />
                                      <div>
                                          <p className='font-medium'>{book.bookName}</p>
                                          <p>{currency}{book.priceSnapshot}</p>
                                          <p>Quantity: {book.quantity}</p>
                                      </div>
                                  </div>
                              ))}
                          </div>

                          <div className='flex items-center gap-2 justify-center'>
                              <p className={`min-w-2 h-2 rounded-full ${item.data.status === 'CONFIRMED' ? 'bg-green-500' : 'bg-yellow-500'}`}></p>
                              <p>{item.data.status}</p>
                          </div>

                          <div className='flex justify-end'>
                              <button className='border px-4 py-2 text-sm font-medium rounded-sm'>Track Order</button>
                          </div>

                      </div>
                  ))
              }

          </div>

      </div>
  )
}

export default Orders