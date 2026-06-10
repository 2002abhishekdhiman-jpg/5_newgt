import { Link } from 'lucide-react'
import React from 'react'

const page = () => {


  return (
    <>
      <div>
        <img className='w-screen' src='/images/history.png' alt="History" />
      </div>
      <div className='flex items-center h-15 px-10 gap-5'>
        <div>Home</div>
        <p>History</p>
      </div>
      <div className='h-[1px] w-[100%] bg-gray-500'></div>
      <div className='h-[1px] w-[100%] bg-gray-500'></div>
      <div className='w-[80%] m-auto gap-10 my-10'>
        <div>
          <h1 className='text-3xl my-8'>History of GT Holidays</h1>
          <div className='flex flex-col gap-3'>

            <p className='text-[12px] text-gray-500'>Global tourism had reached its zenith over the past year ($8.8 trillion) and India is among its key players. As Indians are assuming a more pronounced sense of tourism today, international destinations have begun to gain more traction, anticipating around 50 million outbound tourists by 2020 from India alone. Citing this trend and banking on its vast opportunity, Karthik Manikandan (Founder & Managing Director, GT Holidays), a globetrotter and hotelier incepted GT Holidays in 2007. The company is dedicated to gratifying leisure trips and corporate recreation, be it MICE events, abroad trips, award functions, incentive trips or international voyages. Established as a mere startup, GT Holidays follows a unique award-winning approach towards travel & tourism that has earned it a position among top 10 tour operators in the Australian, Singapore and Thailand tourism boards, and top five best tour operators in South India.
            </p>
            <p className='text-[12px] text-gray-500'>With such titles to its wall of fame, GT Holidays justifies its repute by being an absolute customization-based travel platform that does not limit itself to any SOP (Standard Operating Procedure) and instead follows a flexible and economical approach. As a well recognized brand in its field, the company ensures to offer never-before like packages to customers resulting from its enriched tie-ups with various travel companies, cruise lines, airlines and tour-buffs around the globe. Offering destination slabs ranging from Rs.2000-200,000, GT Holidays destination packages further club into exclusives like family/kids/elderly-friendly, couples, bachelors, night-life & shopping, education trips and others. Moreover, right from availing visa/passport services to international currency exchanges and sim card provisions with round-the-clock travel assistance and more, customers are pampered to experience every minute of their trip with relaxation and ease.</p>
          </div>

        </div>
        <div>
          <h1 className='text-3xl my-8'>Why GT is Number 1?</h1>
          <div className='flex flex-col gap-3'>

          <p className='text-[12px] text-gray-500'>Right from being introduced to a welcoming webpage followed by an easy booking process, GT Holidays ensures its guests receive prompt and immediate responses within an hour’s time. On finalizing the package, the best price is quoted within 24 hours after which the company takes full responsibility of guest coordination inclusive of their food/drink preferences for the rest of their journeys. Walking the extra mile, the company makes note of customer’s special dates while on-journey so as to plan a surprise either on-flight or at the destination, giving its clients that extra oomph factor to feel special. Exclusive priority stickers are provided to booked seats and luggage bags so customers enjoy extra special services from partnered vendors.</p>
          <p className='text-[12px] text-gray-500'>As one with a PAN India presence, GT Holidays owns around 60 in-house multi-lingual guides for on-tour requirements, and frequent feedbacks (during & after trips) are considered (via WhatsApp) to improve services and ensure no flaws occur throughout the journey.</p>
          <p className='text-[12px] text-gray-500'>Karthik himself is an ardent traveller; he attends conferences, exhibitions and events overseas, and develops relevant contacts abroad. The reason for which, he states, “Is to boost our ranking as our knowledge capacity helps us provide a vast checklist of destination options and thus we are pioneers for introducing new destinations to the itineraries of our guests, boosting client spirits & ours as well”. Despite incepting as a young startup, GT Holidays earns a turnover of Rs.140 crore annually today and aims at reaching Rs.200 crore over the next three years.</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default page
