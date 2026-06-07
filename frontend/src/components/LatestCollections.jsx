import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import BookItem from './BookItem';

const LatestCollections = () => {

    const {books} = useContext(ShopContext);
    const [latestBooks, setLatestBooks] = useState([]);

    useEffect(()=>{
        setLatestBooks(books.slice(0,10));
    },[books])

  return (
      <div className='my-10'>
          <div className='text-center py-8 text-3xl'>
              <Title text1={'LATEST'} text2={'COLLECTIONS'} />
              <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
                  Explore our latest arrivals, from timeless classics to modern page-turners, there's something for every reader.
                  Browse our latest collections and get lost in a great story.
              </p>
          </div>

          {/* rendering books */}
          <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
            {
                latestBooks.map((item,index)=>(
                    <BookItem key={index} id={item.id} image={item.imageUrl} price={item.price} name={item.bookName}/>
                ))
            }

          </div>
      </div>
  )
}

export default LatestCollections