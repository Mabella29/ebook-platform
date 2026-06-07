import React, { useContext, useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import RelatedProduct from '../components/RelatedProduct';


const Product = () => {
  const {productId} = useParams();
  const{books, currency,token, addToCart} = useContext(ShopContext);
  const[productData, setProductData] = useState(false);

   const navigate = useNavigate();


  const fetchProduct = ()=>{
    const book = books.find(item => item.id === productId);
    if(book){
        console.log(book);
      setProductData(book);
      return null;

    }
   
  }

  useEffect(()=>{
    fetchProduct();
  },[productId,books])

  useEffect(()=>{
    if (!token) {
      navigate('/login');
      
    }

  },[token])

  return productData? (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100 '>
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>

        {/* product image */}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
            <img src={productData.imageUrl} alt="" className='w-[24%] sm:w-1/2 sm:mb-3' />
        </div>

        {/* product info */}

        <div className='flex-1'>
          <h1 className='font-medium text-2xl mt-2'>{productData.bookName}</h1>

          <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
          <p className='mt-5 text-gray-500 md:w-4/5'>{productData.description}</p>
          <button onClick={()=>!token? navigate('/login'): addToCart(productData.id,1)} className='bg-black text-white px-8 py-3 text-sm active:bg-gray-700'>ADD TO CART</button>
          <hr className='mt-8 sm:w-4/5'/>
       </div>
     </div>

     {/* related product */}
     <RelatedProduct category={productData.category}/>
      
    </div>
  ):<div className='opacity-0'></div>
}

export default Product