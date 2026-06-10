import React from 'react'
import { FaStopwatch } from "react-icons/fa";
const page = () => {
  const arr = [
    {
      img: 'https://group.gtholidays.in/wp-content/uploads/2024/05/europe-winter-group-departure.jpg',
      h: 'Europe winter group Deperature Ex Chennai',
      time: '9 Night 10 Days'
    },
    {
      img: 'https://group.gtholidays.in/wp-content/uploads/2025/07/china-group-departure-ex-chennai-600x599.jpg',
      h: 'China Group Departure ex Chennai',
      time: '9 Night 10 Days'
    },
    {
      img: 'https://group.gtholidays.in/wp-content/uploads/2023/08/Singapore-and-Malaysia-Group-Tour-768x768.jpg',
      h: 'Malaysia and Singapore Group Departure ex Chennai',
      time: '9 Night 10 Days'
    },
    {
      img: 'https://group.gtholidays.in/wp-content/uploads/2024/11/vietnam-group-tour-ex-chennai.jpg',
      h: 'Vietnam and Cambodia Group Departure ex Chennai',
      time: '9 Night 10 Days'
    },
    {
      img: '	https://group.gtholidays.in/wp-content/uploads/2023/08/Thailand-Group-Tour-768x768.jpg',
      h: 'Egypt Treasures Group Tour ex Chennai',
      time: '9 Night 10 Days'
    },
  ]
  return (
    <>
      <div>
        <img src="/images/groupTour.png" alt="" />

        <div className='flex flex-col gap-5 w-[80%] mx-auto my-10'>
          <h1 className='text-4xl'>Ultimate Group Tour Adventures</h1>
          <h1 className='text-4xl'>Winter Groups for 2026</h1>
        </div>
        {/* Cards  */}

        <div className='flex flex-wrap gap-5 w-[90%] mx-auto'>
          {/* Card  */}
          {
            arr.map((item , index) => {
              return (
                <div key={index} className='w-[300px] border border-black'>
                  <img width={300} src={item.img} alt="Image not found" />
                  <div className='text-[20px] flex flex-col gap-1 py-3 px-1'>
                    <h1>{item.h}</h1>
                    <p className='flex items-center gap-2 font-bold text-yellow-500'><FaStopwatch />{item.time}</p>
                  </div>
                </div>
              )
            })
          }

        </div>
      </div>
    </>
  )
}

export default page