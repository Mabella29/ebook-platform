import React, { createContext, use, useEffect, useState } from 'react'
import axios from 'axios'
import {toast } from 'react-toastify';

export const ShopContext = createContext();

const ShopContextProvider = (props) =>{
    const baseUrl = import.meta.env.VITE_BASE_URL;
    const [books, setBooks] = useState([]);
    const [token, setToken] = useState(localStorage.getItem('token') || "")
    const [search, setSearch] = useState("");
    const [showSearch, setShowSearch] = useState(false);
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState();
    const [cartItems, setcartItems] = useState({});
    const [cartCount, setCartCount] = useState(0);

    const currency = '$';
    const delivery_fee = 10;

    const fetchBooks = async ()=>{
        try {
            const res = await axios.get(baseUrl+`/api/v1/books?page=${currentPage}&size=10`,{headers:{
                Authorization : `Bearer ${token}`
            }});

            if(res.data.success){
                setBooks(res.data.data.content);
                setTotalPages(res.data.data.totalPages)
            }
        } catch (error) {
            console.log(error);
            
        }
    }


    const searchBooks = async()=>{
        try {
            const res = await axios.get(baseUrl+`/api/v1/books/search?searchTerm=${search}&page=${currentPage}&size=10`);
            if (res.data.success) {
                setBooks(res.data.data.content);
                setTotalPages(res.data.data.totalPages);
                
            }
            
        } catch (error) {
            console.log(error);
            
        }
    }

    const addToCart = async(bookId,quantity)=>{
       try {
         const res = await axios.post(baseUrl + '/api/v1/cart/items',
            {bookId,quantity},
        {headers:{
            Authorization: `Bearer ${token}`
        }});
        if (res.data.success) {
            setCartCount(prev => prev + 1);
            toast.success('Book added to cart')
            
        }
        
        
       } catch (error) {
        if (error.response && error.response.status === 401) {
            setToken("");
            localStorage.removeItem('token');
            toast.error('Session expired, please login again')

        }
        else{
            console.log(error);
        toast.error(error.message);
        }
        
       }
    }

    const fetchCartCount = async ()=>{
        const res = await axios.get(baseUrl+'/api/v1/cart',{headers:{
            Authorization:`Bearer ${token}`
        }})
        if (res.data.success) {
            setCartCount(res.data.data.totalItems);
            
        }
    }
   
    useEffect(()=>{
    if(token) fetchCartCount();
},[token])

    useEffect(()=>{
        if (search) {
            searchBooks();
        }
        else{
            fetchBooks();
        }
        
    },[search,currentPage,token])

    


    const value = {
        books,currency,delivery_fee, token, setToken, currentPage, setCurrentPage, totalPages, setTotalPages,
        search, setSearch,showSearch,setShowSearch,baseUrl,addToCart,cartItems,cartCount,fetchCartCount,setcartItems

    }

    return(
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>

    )
}
export default ShopContextProvider;