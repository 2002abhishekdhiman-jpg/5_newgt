import React from 'react'

const EnquiryForm = () => {
  return (
    <div className='fixed  top-5 z-1000 min-w-[100%]'>
      <div className='w-[60%] mx-auto bg-white'>
        <div className='flex justify-between py-3 px-5 bg-yellow-600'>
          <h1></h1>
          <h1 className='text-center'>ENQUIRY NOW</h1>
          <span>❌</span>
        </div>
        <div className='w-[90%] mx-auto flex flex-col gap-5 py-3 px-5'>
          <input className='px-5 border border-gray-300 bx-4 py-2' type="text" placeholder='Name*' />
          <input className='px-5 border border-gray-300 bx-4 py-2' type="text" placeholder='City of Residency*' />
          <input className='px-5 border border-gray-300 bx-4 py-2' type="text" placeholder='Email*' />
          <input className='px-5 border border-gray-300 bx-4 py-2' type="number" placeholder='Phone number'  />
          <input className='px-5 border border-gray-300 bx-4 py-2' type="number" placeholder='WhatsApp Number*' />
          <input className='px-5 border border-gray-300 bx-4 py-2' type="text" placeholder='Travell Destination*' />
          <input className='px-5 border border-gray-300 bx-4 py-2' type="text" placeholder='Date of Travel*' />
          <input className='px-5 border border-gray-300 bx-4 py-2' type="text" placeholder='No. Of People*' />
          <input className='px-5 border border-gray-300 bx-4 py-2' type="text" placeholder='Vacation Type' />
          <button className='bg-yellow-600 px-4 py-2'>SUBMIT NOW</button>
        </div>
      </div>
    </div>
  )
}

export default EnquiryForm
