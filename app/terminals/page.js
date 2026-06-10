import React from 'react'
import Carousel from '../components/Carousal'

const page = () => {

  return (
    <>
      <Carousel/>
      <div className='flex items-center h-15 px-40 gap-5'>
        <div>Home</div>
        <p>About Us</p>
        <p>Terminals</p>
      </div>
      <div className='h-[0.5px] w-[100%] bg-gray-500'></div>
      <h1 className='text-center text-3xl mt-10'>Check Out Our Articles</h1>
    </>
  )
}

export default page
