import { Link } from 'lucide-react'
import React from 'react'

const page = () => {

  return (
    <>
      <div>
        <img src='/images/awards.png' alt="Awards" />
      </div>
      <div className='flex items-center h-15 px-10 gap-5'>
        <div>Home</div>
        <p>About Us</p>
        <p>Awards & Achievments</p>
      </div>
      <div className='h-[1px] w-[100%] bg-gray-500'></div>
    </>
  )
}

export default page
