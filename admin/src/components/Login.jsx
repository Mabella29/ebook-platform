import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { baseUrl } from '../App';
import { toast } from 'react-toastify';


function Login({setToken}) {
   const[email, setEmail] = useState("");
   const[password, setPassword] = useState("");

   const onSubmitHandler = async(e) =>{

    try {
        e.preventDefault();

        const res = await axios.post(baseUrl + '/api/v1/users/login',{email,userPassword:password})
        if(res.data.success){
            setToken(res.data.data.token);
            toast.success("Login successful")
            
        }
        else {
            toast.error(res.data.message)
        }
    } catch (error) {
        console.log(error)
        toast.error(error.message) 
        
    }
   }

  return (
      <div className='min-h-screen flex items-center justify-center w-full'>
          <div className='bg-white shadow-md px-8 rounded-lg py-6 max-w-md'>
              <h2 className='text-2xl font-bold mb-4'>Login</h2>

              <form onSubmit={onSubmitHandler}>
                  <div className='mb-3 min-w-72'>
                      <p className='text-sm font-medium mb-2 text-gray-700'>Email</p>
                      <input
                          className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none'
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder='youremail@gmail.com'
                          required />
                  </div>

                  <div className='mb-3 min-w-72'>
                      <p className='text-sm font-medium mb-2 text-gray-700'>Password</p>
                      <input
                          className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none'
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder='enter your password'
                          required />
                  </div>

                  <button className='mt-2 w-full py-2 px-4 rounded-md text-white bg-black' type='submit'>Login</button>

              </form>
          </div>
      </div>
  )
}

export default Login