"use client";

import React, { useState } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";

const Page = () => {
  const [open, setOpen] = useState(null);

  const arr = [
    {
      img: 'https://www.gtholidays.in/wp-content/uploads/2019/11/adelaide-australia-holiday-packages-870x500.jpg',
      h: 'When the best time to travel to Australia From India',
      p: 'For Indian tourists craving an escape from the tropical heat back home, Australia’s vast desert outback, pristine beaches, and vibrant sights seem nothing short of a paradise'
    },
    {
      img: 'https://gtholidays-in-files.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/09/16142942/bali-gate-of-heaven.png',
      h: 'When the best time to travel to Australia From India',
      p: 'Bali, the enchanting island paradise in Indonesia, has become a sought-after destination for Indian travellers seeking a memorable vacation. With its pristine beaches, vibrant cult'
    },
    {
      img: 'https://gtholidays-in-files.s3.ap-south-1.amazonaws.com/wp-content/uploads/2021/02/16142943/srilanka-cruise-2-870x500.jpg',
      h: 'When the best time to travel to Australia From India',
      p: 'Sri Lanka is an ideal destination for South Indians to explore and enjoy. Nestled in the Indian Ocean, just beneath India, the country has a rich history, culture, and stunning nat'
    },
    {
      img: 'https://gtholidays-in-files.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/11/23043226/Jewellery-Shopping-in-Dubai.jpg',
      h: 'When the best time to travel to Australia From India',
      p: 'Indians are the world’s second-biggest gold buyers, thanks to its reputation as one of the safest investment options, believing gold to protect us from bad times. There’s no be'
    },
    {
      img: 'https://gtholidays-in-files.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/11/23013229/About-Dubai-Burj-Khalifa.jpg',
      h: 'When the best time to travel to Australia From India',
      p: 'Dubai’s extravagant architecture is a reflection of its ambition to stand out on the global stage. With limited natural resources, the city has leveraged tourism and real est'
    },
    {
      img: 'https://gtholidays-in-files.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/11/23004514/Museum-of-Illusions-in-Dubai.jpg',
      h: 'When the best time to travel to Australia From India',
      p: 'Dubai is an extravagant city where people don’t do anything by halves. From the Dubai Mall to the Dubai Frame, innovation and opulence define this Middle Eastern metropolis. It�'
    },
  ]

  const handleDrop = (index) => {
    setOpen(open === index ? null : index);
  };
  console.log(open)
  return (
    <>
      {/* Banner */}
      <div>
        <img
          src="/images/blogs.png"
          alt="FAQs Banner"
          className="w-full"
        />
      </div>

      {/* Breadcrumb */}
      <div className="flex items-center h-15 px-40 gap-5">
        <div>Home</div>
        <p>FAQs</p>

      </div>
      <hr />
      {/* Heading */}
      <div className="w-[60%] mx-auto mt-10">
        <h1 className="text-4xl font-bold">FAQs</h1>
      </div>

      {/* blogs Section */}
      {/* Left  */}
      <div className="flex">

      <div className="flex gap-20 flex-col w-[70%]">
        {
          arr.map(item => {
            return (
              <div key={item.p} className="w-[100%] px-20">
                <img src={item.img} alt="" />
                <div className="flex flex-col gap-3 mt-4">
                  <h1 className="text-3xl">{item.h}</h1>
                  <p>{item.p}</p>
                  <button className="w-[30%] border border-black px-15 bg-yellow-600 hover:bg-black hover:text-white py-2">Read More</button>
                </div>
              </div>
            )
          })
        }

      </div>
      {/* Right  */}
      <div className="flex">
        
      </div>
        </div>
    </>
  );
};

export default Page;