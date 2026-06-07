import React from 'react'
import Title from '../components/Title'
import {assets} from '../assets/assets'
import Newsletter from '../components/Newsletter'

function About() {
  return (
    <div className=''>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'}/>
      </div>

      <div className='my-10 flex flex0col md:flex-row gap-16'>
        <img className='w-full md:w-[450px]' src={assets.pexels} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
        <p>At eBook, we believe that every great story deserves to be discovered. We are a passionate team of book lovers dedicated to bringing the world's finest literature right to your fingertips, from timeless classics to contemporary bestsellers.</p>
        <p>Founded with a simple idea that reading should be accessible to everyone, we have built a platform where book lovers can explore, discover, and purchase books across every genre with ease</p>
         <b className='text-gray-800'>Our Mission</b>
         <p>Our mission is to make reading more accessible and enjoyable for everyone. We are committed to offering a curated selection of quality books at fair prices, delivered with a seamless shopping experience</p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'}/>

      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quanlity Assurance:</b>
          <p className='text-gray-600'>Every book on our platform is carefully selected and verified to ensure you receive exactly what you ordered, in perfect condition and true to its description</p>
        </div>
         <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convinience:</b>
          <p className='text-gray-600'>Shop from the comfort of your home, browse by category, search by title or author, and have your books delivered straight to your door. Reading has never been this easy.</p>
        </div>
         <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Our dedicated support team is always ready to help. Whether you have a question about an order or need a recommendation, we are just a message away because your satisfaction is our priority.</p>
        </div>
      </div>

      <Newsletter/>
      
    </div>
  )
}

export default About