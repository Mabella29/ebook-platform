import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import BookItem from '../components/BookItem';
import { assets } from '../assets/assets';
import Title from '../components/Title';

function Collections() {
  const {books,currentPage,setCurrentPage, totalPages} = useContext(ShopContext);

  const[showFilter, setShowFilter] = useState(false);
  const[filterBooks, setFilterBooks] = useState([]);
  const[category,setCategory] = useState([]);
  const[sortType, setSortType] = useState('relevant');

  const toggleCategory = (e)=>{
    if(category.includes(e.target.value)){
      setCategory(prev=>prev.filter(item=> item != e.target.value))
    }
    else{
      setCategory(prev => [...prev, e.target.value])
    }
  }

  const applyFilter = ()=>{
    //to prevent modifying the original products
    //we create a copy of it
    let booksCopy = books.slice();

    if (category.length > 0) {
      booksCopy = booksCopy.filter(item => category.includes(item.category))
      
    }
    setFilterBooks(booksCopy);
  }

  const sortBooks = ()=>{
    let filterBookCopy = filterBooks.slice();

    switch (sortType) {
      case 'low-high':
        setFilterBooks(filterBookCopy.sort((a, b) => (a.price - b.price)));
        break;

      case 'high-low':
        setFilterBooks(filterBookCopy.sort((a, b) => (b.price - a.price)));
        break;

      default:
        applyFilter(); 
        break;
    }
  }

  useEffect(()=>{
    setFilterBooks(books)

  },[books])


  useEffect(()=>{
    applyFilter();

  },[category])

  useEffect(()=>{
    sortBooks();
  },[sortType])
   

  return (
    <div className='flex flex-col sm:flex-row gap- sm:gap-10 pt-10 border-t'>
      {/* filter */}
      <div className='min-w-60'>
        <p onClick={() => setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>FILTERS
          <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown} alt="" />
        </p>
        {/* category filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input className='w-3' onChange={toggleCategory}  type="checkbox" value={"Fiction"} /> Fiction
            </p>
            <p className='flex gap-2'>
              <input className='w-3' onChange={toggleCategory} type="checkbox" value={"Non-Fiction"} /> Non-Fiction
            </p>

            <p className='flex gap-2'>
              <input className='w-3' onChange={toggleCategory} type="checkbox" value={"Academic"} /> Academic
            </p>

            <p className='flex gap-2'>
              <input className='w-3' onChange={toggleCategory} type="checkbox" value={"Others"} /> Others
            </p>

          </div>
        </div>
      </div>
      {/* right side */}
      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title text1={'ALL'} text2={'COLLECTIONS'} />
          {/* product sort */}
          <select onChange={(e)=>setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2'>
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>

        </div>

        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {
            filterBooks.map((item,index)=>(
              <BookItem key={index} id={item.id} name={item.bookName} image={item.imageUrl} price={item.price}/>
            ))
          }
        </div>

        <div className='flex justify-center gap-4 items-center mt-10 mb-6'>
           <button className='bg-red-500 text-white rounded-lg cursor-pointer px-5 py-3' onClick={()=>setCurrentPage(prev => prev -1)} disabled={currentPage === 0}>Previous</button>
           <span className=''>{currentPage + 1} of {totalPages}</span>
           <button className='bg-black text-white rounded-lg cursor-pointer px-5 py-3' onClick={()=>setCurrentPage(prev => prev + 1)} disabled={currentPage === totalPages -1}>Next</button>
        </div>

      </div>

    </div>
  )
}

export default Collections