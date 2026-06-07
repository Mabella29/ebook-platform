import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const {baseUrl, token, setToken} = useContext(ShopContext);
  const [currentState, setCurrentState] = useState('Login');
  const [name, setName] = useState("");
  const[email, setEmail] = useState("");
  const[userPassword, setUserPassword] = useState("");
  const navigate = useNavigate();

  const onSubmitHandler = (e)=>{
    e.preventDefault();

    if (currentState === 'Sign Up') {
      registerUser();
      setName('');
      setEmail('');
      setUserPassword('');
      
    }else{
        fetchUser();
        setEmail('');
        setUserPassword('');
    }

  }

  const fetchUser = async () =>{
    try {
      const res = await axios.post(baseUrl+'/api/v1/users/login',{email,userPassword});
      if (res.data.success) {
        setToken(res.data.data.token);
        localStorage.setItem('token', res.data.data.token);
        
      }
      
    } catch (error) {
      console.log(error);
      
    }
  }

  const registerUser = async()=>{
    try {
      const res = await axios.post(baseUrl + '/api/v1/users/register',{userName:name,email,userPassword});

      if (res.data.success) {
        setToken(res.data.data.token);
        localStorage.setItem('token',res.data.data.token);
        
      }
    } catch (error) {
      console.log(error)
      
    }
  }

  useEffect(()=>{
    if(token){
       navigate('/');
    }

  },[token])

  return (

    <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800 '>
      <div className='inline-flex items-center gap-2 mb-2 mt-10'>
        <p className='text-3xl prata-regular'>{currentState}</p>
        <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
      </div>
     {currentState === 'Login'? '': <input onChange={(e)=>setName(e.target.value)} value={name} type="text" className='w-full px-3 py-2 border border-gray-800' placeholder='Name' required />}
      <input onChange={(e)=>setEmail(e.target.value)} value={email} type="email" className='w-full px-3 py-2 border border-gray-800' placeholder='Email' required/>
      <input onChange={(e)=>setUserPassword(e.target.value)} value={userPassword} type="password" className='w-full px-3 py-2 border border-gray-800' placeholder='Password' required/>

      <div className='w-full flex justify-between text-sm mt-[-8px]'>
        <p className='cursor-pointer'>Forgot your password</p>
        {
          currentState === 'Login'
          ? <p onClick={()=>setCurrentState('Sign Up')} className='cursor-pointer'>Create Account</p>
          : <p onClick={()=> setCurrentState('Login')} className='cursor-pointer'>Login Here</p>
        }
      </div>
      <button className='mt-4 font-light py-2 px-8 rounded-md text-white bg-black' type='submit'>{currentState === 'Login'? 'Sign In':'Sign Up'}</button>
    </form>
  )
}

export default Login