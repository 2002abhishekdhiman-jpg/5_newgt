import { Link } from 'lucide-react'
import React from 'react'

const page = () => {

  const arr = [
    { id : 1,head: '1000+', para: 'Partners', back: 'We, GT Holidays strongly preserve transparency and our actions always go together. All the policies and tour packages are framed as per the legal law.' },
    { id : 2,head: '2k+', para: 'Properties', back: 'We focus on the main objectives and implement effective steps to accomplish on time. Our entire team analyses the results and aim for higher objectives.' },
    { id : 3,head: '300k+', para: 'Destinations', back: 'Customers play an important role for us. We understand the requirements of each of our customers and offer packages suiting to their budget and need.' },
    { id : 4,head: '40k+', para: 'Booking', back: 'The travel company in Chennai keeps looking for new ideas and techniques to satisfy their customers. We would also request our clients and customers to suggest for new ideas when needed.' },
  ]
  return (
    <>
      <div>
        <img src='/images/about.png' alt="About" />
      </div>
      <div className='flex items-center h-15 px-10 gap-5'>
        <div>Home</div>
        <p>About</p>
      </div>
      <div className='h-[1px] w-[100%] bg-gray-500'></div>
      <div className='max-w-[80%] mx-auto mt-5'>
        <h1 className='text-4xl text-center'>Our Story</h1>
        <p className='text-[0.9rem] text-gray-500'>We are an ISO 9001: 2008 certified company that aim to set clear goals, fix the priorities and organize the resources effectively. GT Holidays enables you to discover a new destination and offer unique ideas to your travel.</p>
        <p className='text-[0.9rem] text-gray-500'>Our travel company offers a complete business travel environment for MICE (Meetings, Incentives, Conferences and Events) services at affordable cost. We provide a wide range of holiday tour packages for all the domestic and international destinations across the world</p>
      </div>
      <div className='flex max-w-[80%] m-auto gap-20 my-15'>
        <img width="570" height="184" src="https://www.gtholidays.in/wp-content/uploads/2019/08/Photographer-holding-a-camera-lens-focusing-during-the-travel.jpg" alt="Photographer holding a camera lens"></img>

        <img width="574" height="188" src="https://www.gtholidays.in/wp-content/uploads/2019/12/test.png" alt="about GT holidays"></img>
      </div>
      <div className='h-[1px] w-[100%] bg-gray-500'></div>
      <div className='w-[80%] m-auto flex gap-10 my-10'>
        <div>
          <h1 className='text-3xl'>Our Mission</h1>
          <p className='text-[12px] text-gray-500'>GT Holidays is a full integrated travel company that offers comprehensive solutions for all the business and leisure travelers across the world. This prestigious travel company in Chennai mainly aims to satisfy the client’s requirements with ultimate transparency and cost-effectiveness. We assure to offer round the clock support and assistance at any point of your travel.
          </p>
        </div>
        <div>
          <h1 className='text-3xl'>Our Vision</h1>
          <p className='text-[12px] text-gray-500'>Our GT Team is striving hard to become the world class travel company and industry leader in the near future. We are planning to focus on customer centric approach and gain recognition among the worldwide clients. The travel company believes in maintaining highest quality standards and craft extraordinary moments especially for you.</p>
        </div>
      </div>


      <div className="flex gap-4 my-10 items-center w-[80%] mx-auto justify-center bg-gray-100">
        {
          arr.map(item => {
            return (
              
              <div key={item.id} className="group w-80 h-52 [perspective:1000px]">
                <div className="relative h-full w-full shadow-xl transition-all duration-700 [transform-style:preserve-3d] hover:[transform:rotateY(180deg)]">

                  {/* Front Side */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center border-8 border-yellow-600 bg-white text-black [backface-visibility:hidden]">
                    <h2 className="text-2xl font-bold">{item.head}</h2>
                    <p className="mt-2 text-sm">{item.para}</p>
                  </div>

                  {/* Back Side */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-700 text-white [transform:rotateY(180deg)] [backface-visibility:hidden]">
                    <p className="px-4 text-sm">{item.back}</p>
                  </div>

                </div>
              </div>
            )
          })
        }
      </div>
    </>
  )
}

export default page
