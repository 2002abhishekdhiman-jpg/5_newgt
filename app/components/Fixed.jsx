"use client";
import React, { useState } from 'react'
import { FaWhatsapp } from "react-icons/fa";
import EnquiryForm from './EnquiryForm';
const Fixed = () => {
    const [popup , setPopup] = useState(false);

    const handlePopup = ()=>{
      setPopup((prev)=> !prev)
    }
    console.log(popup)

  return (
    <>
      {/* WhatsApp logo  */}
      <div className='z-[1000] max-[1200px]:p-[12px] fixed bottom-2 flex items-center justify-between px-4 min-w-[100%]'>
        <div className='w-[50%] max-[1200px]:p-[12px]'>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 64 64"
            className="w-16 h-16"
          >
            <circle cx="30" cy="30" r="30" fill="#25D366" />

            <path
              fill="#fff"
              d="M32 14C22.1 14 14 22.1 14 32c0 3.2.9 6.4 2.5 9.2L14 50l9-2.4c2.6 1.4 5.6 2.1 9 2.1 9.9 0 18-8.1 18-18S41.9 14 32 14zm0 32.5c-2.8 0-5.5-.8-7.8-2.2l-.6-.3-5.3 1.4 1.4-5.1-.4-.6A14.4 14.4 0 1 1 32 46.5zm8.2-10.8c-.4-.2-2.2-1.1-2.6-1.2-.3-.1-.6-.2-.8.2-.2.3-1 1.2-1.2 1.4-.2.2-.4.3-.8.1-2.3-1.1-3.8-2.1-5.3-4.7-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.2-.4.3-.6.1-.2 0-.5-.1-.7-.1-.2-.8-2-1.1-2.8-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.3 3.4 1.5 3.6c.2.2 2.5 3.9 6.1 5.4.9.4 1.6.6 2.2.8.9.3 1.8.2 2.5.1.8-.1 2.2-.9 2.5-1.8.3-.9.3-1.7.2-1.8-.1-.2-.3-.3-.7-.5z"
            />
          </svg>
        </div>
        <div className='w-[50%] flex justify-end'>
          <div onClick={()=>handlePopup()} className='max-[1200px]:px-2 bg-yellow-600 w-[10rem] text-center py-1'>
            ENQUIRY NOW
          </div>
        </div>
      </div>
      {popup && <EnquiryForm/>}
      {/* Enquiry Now  */}
    </>
  )
}

export default Fixed
