import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { baseUrl, currency } from '../App';
import { toast } from 'react-toastify';
import { assets } from '../assets/assets';

function List({token}) {
    const[list,setLists] = useState([]);
    const[currentPage, setCurrentPage] = useState(0);
    const[totalPages, setTotalPages] = useState();

    const fetchBooks = async ()=>{
        try {
            const response = await axios.get(baseUrl+`/api/v1/books?page=${currentPage}&size=10`,
                {headers:{
                    Authorization: `Bearer ${token}`
                }});
            console.log(response);
            if (response.data.success) {
                setLists(response.data.data.content)
                setTotalPages(response.data.data.totalPages);
                
            } else {
                toast.error(response.data.message)
                
            }
            
        } catch (error) {
            console.log(error);
            toast.error(error.message);
            
        }

    }

    const removeItem = async (id) =>{
        try {
            const res = await axios.delete(baseUrl+`/api/v1/books/${id}`,{headers:{
            Authorization: `Bearer ${token}`
        }});

        if(res.data.success){
            toast.success(res.data.message);
            await fetchBooks();
        }
        else{
            toast.error(res.data.message)
        }
        } catch (error) {
            console.log(error);
            toast.error(error.message)
            
        }
    }

    useEffect(()=>{
        fetchBooks();
    },[currentPage])
  return (

    <>
    <p className='mb-2'>All Book List</p>

    <div className='flex flex-col gap-2'>
        <div className='hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm'>
            <b>Image</b>
            <b>Name</b>
            <b>Category</b>
            <b>Price</b>
            <b className='text-center'>Action</b>
        </div>

        {
            list.map((item, index)=>(
                <div className='grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-2 py-1 px-2 border text-sm ' key={index}>
                    <img className='w-12' src={item.imageUrl? item.imageUrl:assets.upload} alt="" />
                    <p>{item.bookName}</p>
                    <p>{item.category}</p>
                    <p>{currency}{item.price}</p>
                    <p onClick={() => removeItem(item.id)} className='text-right md:text-center cursor-pointer text-lg'>X</p>

                </div>
            ))
        }
    </div>
     <div className='flex justify-center items-center mt-6 gap-4'>
            <button className='bg-red-500 text-white text-sm px-5 py-3 rounded-lg' onClick={()=>setCurrentPage(prev=> prev -1)} disabled={currentPage === 0}>Previous</button>
            <span>{currentPage +1} of {totalPages}</span>
            <button className='bg-black text-white text-sm px-5 py-3 rounded-lg' onClick={()=>setCurrentPage(prev => prev + 1)} disabled={currentPage === totalPages -1}>Next</button>
        </div>
    </>
  )
}

export default List