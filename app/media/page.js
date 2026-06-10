import { Link } from 'lucide-react'
import React from 'react'

const page = () => {

  return (
    <>
      <div>
        <img src='/images/media.png' alt="Media" />
      </div>
      <div className='flex items-center h-15 px-40 gap-5'>
        <div>Home</div>
        <p>About Us</p>
        <p>Media</p>
      </div>
      <div className='h-[0.5px] w-[100%] bg-gray-500'></div>
      <h1 className='text-center text-3xl mt-10'>Check Out Our Articles</h1>
      <div className='flex gap-5 w-[60%] mt-20 mx-auto'>
        <img src="https://www.gtholidays.in/wp-content/uploads/2023/04/The-Weekend-Leader-English--300x101.png" width="300" height="101" alt="The Weekend Leader English" title="The Weekend Leader English"></img>

        <img decoding="async" className="vc_single_image-img " src="https://www.gtholidays.in/wp-content/uploads/2023/04/The-Weekend-Leader-Tamil-300x101.png" width="300" height="101" alt="The Weekend Leader Tamil" title="The Weekend Leader Tamil"></img>

        <img decoding="async" className="vc_single_image-img " src="https://www.gtholidays.in/wp-content/uploads/2019/11/YS-Tamil-Logo-300x101.png" width="300" height="101" alt="YS Tamil Logo" title="YS Tamil Logo"></img>

      </div>
    </>
  )
}

export default page
