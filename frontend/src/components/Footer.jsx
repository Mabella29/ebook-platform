import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-12 my-10 mt-40 text-sm'>
            <div>
                <img src={assets.LoGO} alt="" className='mb-5 w-24' />
                <p className='w-full md:w-2/3 text-gray-600 '>
                   Your one-stop destination for books of every genre. 
                   From timeless classics to modern page-turners, we bring the world of reading to your fingertips.
                </p>
            </div>

            <div>
                <p className='text-xl font-medium mb-5'>COMPANY</p>
                <ul className='flex flex-col gap-1 text-gray-600'>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Collections</li>
                    <li>Contact</li>
                </ul>
            </div>

            <div>
                <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                <ul className='flex flex-col gap-1 text-gray-600'>
                    <li>+1-212-546-7890</li>
                    <li>contact@ebook.com</li>
                </ul>
            </div>
        </div>
        <div>
            <hr />
            <p className='py-5 text-sm text-center'>Copyright 2026@ ebook.com- All Rights Reserved </p>
        </div>
    </div>
  )
}

export default Footer