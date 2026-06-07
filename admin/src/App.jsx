import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar"
import {Routes, Route} from 'react-router-dom'
import Add from "./pages/Add"
import Orders from "./pages/Orders"
import { useEffect, useState } from "react"
import Login from "./components/Login"
import { ToastContainer, toast } from 'react-toastify';
import List from "./pages/List"


export const baseUrl = import.meta.env.VITE_BASE_URL;
export const currency = '$';


function App() {
  const[token, setToken] = useState(localStorage.getItem('token')||"");

  useEffect(()=>{
    if(token === ""){
      localStorage.removeItem('token');
    }
    else{
      localStorage.setItem('token', token);
    }

  },[token])
  

  return (
    <div className="bg-gray-50 min-h-screen">
      <ToastContainer/>
      {token ===""?<Login setToken={setToken}/> : 
     <>
      <Navbar setToken={setToken}/>
      <hr />

      <div className="flex w-full">
        <Sidebar />

        <div className="w-[70%] mx-auto text-gray-600 my-8 ml-[max(5vw,25px)] text-base">

          <Routes>
            <Route path="/add" element = {<Add token={token}/>}/>
            <Route path="/lists" element={<List token={token}/>} />
            <Route path="/orders" element = {<Orders token={token}/>} />
          </Routes>

        </div>
      </div>
     </>
}

    </div>
  )
}

export default App
