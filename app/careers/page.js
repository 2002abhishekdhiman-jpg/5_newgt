import { Link } from 'lucide-react'
import React from 'react'
import { MdKeyboardArrowDown } from 'react-icons/md';
import { RiArrowRightSFill } from "react-icons/ri";
const page = () => {

  return (
    <>
      <div>
        <img src='/images/careers.png' alt="Careers" />
      </div>
      <div className='flex items-center h-15 px-10 gap-5'>
        <div>Home</div>
        <p>About Us</p>
        <p>Careers</p>
      </div>
      <div className='h-[1px] w-[100%] bg-gray-500'></div>


      <div className='flex w-[80%] mx-auto items-center gap-5 justify-center my-10'>
        <div className='w-full flex flex-col gap-5'>
          <h1 className='text-3xl mt-5'>Job Openings</h1>
          <hr />
          <div className='text-[20px] flex flex-col gap-2'>
            <p className='flex items-center'><RiArrowRightSFill />AI SEO Content Strategist & Writer</p>
            <hr />
            <p className='flex items-center'><RiArrowRightSFill />Senior WordPress Developer</p>
            <hr />
            <p className='flex items-center'><RiArrowRightSFill />Digital Marketing Executive</p>
            <hr />
            <p className='flex items-center'><RiArrowRightSFill />Creative Graphic Designer</p>
            <hr />
            <p className='flex items-center'><RiArrowRightSFill />Senior Travel Consultant</p>
            <hr />
            <p className='flex items-center'><RiArrowRightSFill />Customer Care Professional</p>
            <hr />
            <p className='flex items-center'><RiArrowRightSFill />Accountant</p>
            <hr />
          </div>
        </div>
        <div className='w-full'>
          <h2 className='text-center text-2xl my-10'>Apply For Job</h2>

          <div className='flex flex-col gap-5'>
            <input className='border border-gray-300 px-5 py-3' type="text" placeholder='Name*'/>
            <input className='border border-gray-300 px-5 py-3' type="email" placeholder='Email*'/>
            <div className='flex items-center'>
              <div  className='border border-gray-300 p-4 flex items-center justify-center'>

            <MdKeyboardArrowDown />
              </div>
            <input className='border border-gray-300 px-5 py-3 w-[100%]' type="number" placeholder='Phone Number*'/>
            </div>
            <input className='border border-gray-300 px-5 py-3' type="text" placeholder='Position Applying For*'/>
            <input className='border border-gray-300 px-5 py-3' type="text" placeholder='Years Of Experience'/>
            <textarea rows={5} className='border border-gray-300' name="" id="" placeholder='Messege*'></textarea>
            <input className='border border-dashed border-gray-300 px-5 py-3' type="file"/>
            <button className='px-5 py-3 border border-gray-300 bg-yellow-600 hover:bg-black hover:text-white font-bold'>SUBMIT</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default page
