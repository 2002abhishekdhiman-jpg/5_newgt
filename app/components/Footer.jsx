"use client"
import React from 'react'
import { MdEmail } from "react-icons/md";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaGoogle,
} from "react-icons/fa";

const Footer = () => {
  return (
    <>
      <div className='mt-10 max-[640px]:flex-col max-[640px]:h-auto max-[640px]:py-10 flex items-center justify-center gap-20 z-25 h-[15vh] bg-amber-500'>
        {/* Email  */}
        <div className='max-[735px]:px-7 flex gap-2 items-center'>
          <div className='text-7xl'>
            <MdEmail />
          </div>
          <div>
            <h1 className='max-[735px]:text-[15px] text-2xl font-bold'>Get Updates & More</h1>
            <p className='text-[10px] text-gray-800'>Thoughtful thoughts to your inbox</p>
          </div>
        </div>
        <div className='flex items-center'>
          <input className='max-[735px]:px-1 border-1 bg-white border-gray-600 px-5 py-2' type="text" placeholder='Your Email' /><button className='text-center px-5 py-2 bg-yellow-800 text-white'>SUBSCRIBE</button>
        </div>
      </div>
      {/* List Part */}
    <div className='bg-[#121212] text-[#e6d2b5] py-20'>
      <div className="max-w-7xl mx-auto px-6">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Corporate Office */}
          <div>
            <h2 className="text-4xl font-serif mb-6">
              Corporate Office
            </h2>

            <div className="w-32 h-[1px] bg-[#d6c4a8] mb-8"></div>

            <p className="text-gray-300 leading-8">
              GT Holidays Pvt LTD,
              <br />
              Novel Tech Park,
              <br />
              Opposite to 1 MG Mall,
              <br />
              MG Road, Bangalore – 560042
              <br />
              Karnataka, India.
            </p>
          </div>

          {/* Head Office */}
          <div>
            <h2 className="text-4xl font-serif mb-6">
              Head Office
            </h2>

            <div className="w-32 h-[1px] bg-[#d6c4a8] mb-8"></div>

            <p className="text-gray-300 leading-8">
              GT Holidays Pvt LTD,
              <br />
              No.1, Gemini Parsn,
              <br />
              Kodambakkam High Road,
              <br />
              Nungambakkam, Chennai – 600006
              <br />
              Tamil Nadu, India.
            </p>
          </div>

          {/* Branches */}
          <div>
            <h2 className="text-4xl font-serif mb-6">
              Our Branches
            </h2>

            <div className="w-32 h-[1px] bg-[#d6c4a8] mb-8"></div>

            <div className="grid grid-cols-2 gap-x-10 text-gray-300 leading-8">
              <div>
                <p>Mumbai</p>
                <p>Hyderabad</p>
                <p>Bangalore</p>
                <p>Chennai</p>
                <p>Coimbatore</p>
                <p>Erode</p>
                <p>Madurai</p>
              </div>

              <div>
                <p>Trichy</p>
                <p>Salem</p>
                <p>Kochi</p>
                <p>Vellore</p>
                <p>Pondicherry</p>
                <p>Nagercoil</p>
                <p>Kanyakumari</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-20">

          {/* Call Us */}
          <div className="border-l-4 border-gray-300 pl-5">
            <p className="text-gray-300 mb-3">Call Us</p>
            <h3 className="text-4xl font-serif">
              +91 9940882200
            </h3>
          </div>

          {/* Email */}
          <div className="border-l-4 border-gray-300 pl-5">
            <p className="text-gray-300 mb-3">Email Us</p>
            <h3 className="text-4xl font-serif break-all">
              mail@gtholidays.in
            </h3>
          </div>

          {/* Social */}
          <div className="border-l-4 border-gray-300 pl-5">
            <p className="text-gray-300 mb-3">Follow Us</p>

            <div className="flex items-center gap-6 text-3xl">
              <FaFacebookF className='hover:scale-90' />
              <FaInstagram  className='hover:scale-90'/>
              <FaLinkedinIn  className='hover:scale-90'/>
              <FaYoutube  className='hover:scale-90'/>
              <FaGoogle  className='hover:scale-90'/>
            </div>
          </div>

        </div>
      </div>
      
    </div>
    <div className="flex gap-20 h-20 items-center bg-white max-w-7xl mx-auto px-6 text-center text-black text-sm">
        <p>Copyright © 2026 by GT Holidays Pvt Ltd. All Rights Reserved.</p>
        <p>Privacy Policy | Terms & Conditions | Cancellation & Refund Policy</p>
      </div>
    </>

  )
}

export default Footer
