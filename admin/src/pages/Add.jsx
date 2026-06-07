import React, { useState } from 'react'
import { assets } from '../assets/assets'
import axios from 'axios';
import { baseUrl } from '../App';
import { toast } from 'react-toastify';

function Add({token}) {
  const[image,setImage] = useState(false);
  const[name, setName] = useState("");
  const[category, setCategory] = useState("Fiction");
  const[description, setDescription] = useState("");
  const[price, setPrice] = useState("");
  const[stock, setStock] = useState("");

  const onSubmitHandler = async(e)=>{
    try {
      e.preventDefault();

      const formData = new FormData();
      formData.append("bookName", name);
      formData.append("category", category);
      formData.append("price",price);
      formData.append("description", description);
      formData.append("stock", stock);
      formData.append("image", image);


      const response = await axios.post(baseUrl+'/api/v1/books',formData,{
        headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data'
        }
      });

      
      if(response.data.success){
        toast.success('book added successfully');
        setName('');
        setImage(false);
        setDescription('');
        setPrice('');
        setStock('');
        setCategory('');

      }
    } catch (error) {
      console.log(error)
      toast.error(error.message);
    }
  }


  return (
    <form action="" className='flex flex-col items-start w-full gap-3'>
      <div>
        <p>Upload Image</p>

        <div>
          <label htmlFor="img">
            <img className='w-20' src={!image ? assets.upload: URL.createObjectURL(image)} alt="" />
            <input onChange={(e)=> setImage(e.target.files[0])} type="file" id='img' hidden />
          </label>
        </div>
      </div>
        <div className='w-full'>
          <p className='mb-2'>Book Name</p>
          <input onChange={(e) => setName(e.target.value)} value={name} className='w-full max-w-[500px] px-3 py-2' type="text" placeholder='Type here' required />
        </div>

        <div className='w-full'>
          <p className='mb-2'>Description</p>
          <textarea onChange={(e)=> setDescription(e.target.value)} value={description} className='w-full max-w-[500px] px-3 py-2' type="text" placeholder='Write content' required />
        </div>

        <div className='flex flex-col sm:flex-row gap-2 w-full sm:gap-8'>
          <div >
            <p className='mb-2'>Book Category</p>
            <select onChange={(e) => setCategory(e.target.value)} className='w-full px-3 py-2'>
              <option value="Fiction">Fiction</option>
              <option value="Non-Fiction">Non-Fiction</option>
              <option value="Academic">Academic</option>
              <option value="Others">Others</option>
            </select>
          </div>


          <div>
            <p className='mb-2'>Price</p>
            <input onChange={(e)=> setPrice(e.target.value)} value={price} className='w-full px-3 py-2 sm:w-[120px]' type="number" placeholder='39' required />
          </div>

          <div>
            <p className='mb-2'>Stock</p>
            <input onChange={(e)=>setStock(e.target.value)} value={stock} className='w-full px-3 py-2 sm:w-[120px]' type="number" placeholder='10' required />
          </div>
      </div>
       <button onClick={onSubmitHandler} className='w-28 py-3 mt-4 bg-black text-white' type='submit'>Add Book</button>
    </form>
  )
}

export default Add