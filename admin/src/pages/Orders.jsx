import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { baseUrl } from '../App'
import { assets } from '../assets/assets';
import { toast } from 'react-toastify';

function Orders() {
  const[token, setToken] = useState(localStorage.getItem('token') || "");
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async()=>{
    if (!token) {
      return null;
      
    }
    try {
      const res = await axios.get(baseUrl+'/api/v1/orders/all',{headers:{
        Authorization: `Bearer ${token}`
      }})
      console.log(res.data.data.content);

      if (res.data.success) {
        setOrders(res.data.data.content);      
    }
      
    } catch (error) {
      console.log(error);
      
    }

  }

  const updateStatus = async(orderId,status)=>{
    try {
      const res = await axios.put(baseUrl + `/api/v1/orders/${orderId}/status`,{status},{
        headers:{
          Authorization:`Bearer ${token}`
        }
      })
      if (res.data.success) {
       await fetchAllOrders();
         toast.success(res.data.message);
        
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
      
    }
  }

  useEffect(()=>{
    fetchAllOrders();
  },[token])

  return (
    <div>
      <h3>Order Page</h3>
      <div>{
        orders.map((order, index) => (
          <div className='grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-3 items-start border-2 border-gray-200 p-5 md:p-8 my-3 md:my-4 text-xs sm:text-sm text-gray-700' key={index}>
            <img src={assets.parcel} alt="" className='w-12' />
            <div>
              <div>
                {order.items.map((item, i) => {
                  if (i === order.items.length - 1) {
                    return <p className='py-0.5' key={i}>{item.bookName} x {item.quantity}</p>

                  }
                  else {
                    return <p className='py-0.5' key={i}>{item.bookName} x {item.quantity}</p>
                  }
                })}

              </div>
              <div>
                <p className='mt-3 mb-2 font-medium'>{order.deliveryAddress ? order.deliveryAddress.fullName : 'N/A'}</p>
                {order.deliveryAddress && (
                  <>
                    <p>{order.deliveryAddress.street},</p>
                    <p>{order.deliveryAddress.city}, {order.deliveryAddress.state}, {order.deliveryAddress.country}, {order.deliveryAddress.zipCode}</p>
                  </>
                )}
              </div>
              <p>{order.deliveryAddress ? order.deliveryAddress.phoneNumber : 'N/A'}</p>
            </div>
            <div>
              <p className='text-sm sm:text-[15px]'>Items: {order.items.length}</p>
              <p>Payment: {order.paymentStatus}</p>
              <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            <p className='text-sm sm:text-[15px]'>${order.totalPrice}</p>

            <select className='p-2 font-semibold' onChange={(e) => updateStatus(order.orderId, e.target.value)} value={order.status}>
              <option value="PENDING">PENDING</option>
              <option value="CONFIRMED">CONFIRMED</option>
              <option value="SHIPPED">SHIPPED</option>
              <option value="DELIVERED">DELIVERED</option>
              <option value="CANCELLED">CANCELLED</option>
            </select>

          </div>
        ))
      }</div>

    </div>
  )
}

export default Orders