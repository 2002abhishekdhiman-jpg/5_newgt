"use client";

import { Link } from "lucide-react";
import React, { useState } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";

const Page = () => {
  const [open, setOpen] = useState(null);

  const arr = [
    {
      id: 1,
      out: "Why should we book your tour packages?",
      in: "Yes, booking the tickets will offer great benefit in the following ways: You need to know that your bookings are made with a legal fully licensed tour operator. You would be able to save time by booking the tickets with us as we are prompt in organizing all the hotels, tours, flights, etc. You can tailor your dream destination and get the itineraries from our local expert planner.",
    },
    {
      id: 2,
      out: "Are you a legitimate tour operator?",
      in: "Yes, our website is operated under our registered tour operator name 'GT Holidays'. We mainly aim to serve and respond to the customer's needs accordingly. Also, we are awarded as one of the best tour operators in the world. Customer satisfaction is our unique goal and we keep striving hard to reach the ultimate goal.",
    },
    {
      id: 3,
      out: "How do we contact you?",
      in: "For any queries or doubts, please feel free to visit our Contact Us page to know the telephone, email address, and head office address. If you have any questions or concerns, do visit our office during regular office hours and avail immediate assistance.",
    },
    {
      id: 4,
      out: "What kind of vehicles do you use?",
      in: "The vehicles used by us are fully air-conditioned and installed with comfort features. You can definitely enjoy a leisure trip during your vacation.",
    },
    {
      id: 5,
      out: "How do we get to know about your holiday packages, events and peak times?",
      in: "Please note that there will be huge demand for tickets during festival or special event seasons. In such cases, it is better to book your tickets in advance for availability.",
    },
    {
      id: 6,
      out: "What does a Group Tour mean?",
      in: "Booking tour packages for more than one person comes under the Group Tour package. We ensure to offer a wide range of attractive group tour packages along with itineraries and guides. Group tours are really fun and pleasurable too.",
    },
  ];

  const handleDrop = (index) => {
    setOpen(open === index ? null : index);
  };
  console.log(open)
  return (
    <>
      {/* Banner */}
      <div>
        <img
          src="/images/faqs.png"
          alt="FAQs Banner"
          className="w-full"
        />
      </div>

      {/* Breadcrumb */}
      <div className="flex items-center h-15 px-40 gap-2">
        <a href="/">Home</a> <p>/</p>
        <p>FAQs</p>
      </div>

      <div className="h-[0.5px] w-full"></div>

      {/* Heading */}
      <div className="w-[60%] mx-auto mt-10">
        <h1 className="text-4xl font-bold">FAQs</h1>
      </div>

      {/* FAQ Section */}
      <div className="flex flex-col gap-4 w-[60%] mx-auto mt-16 mb-20">
        {arr.map((item, index) => (
          <div
            key={item.id}
            className="overflow-hidden"
          >
            {/* Header */}
            <button
              onClick={() => handleDrop(index)}
              className="w-full flex items-center justify-between px-6 py-5 bg-white hover:bg-gray-50 transition"
            >
              <h2 className="text-lg font-semibold text-left">
                {item.out}
              </h2>

              <MdKeyboardArrowDown
                size={28}
                className={`transition-transform duration-300 ${
                  open === index ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Content */}
            <div
              className={`grid transition-all duration-300 ease-in-out ${
                open === index
                  ? "grid-rows-[1fr]"
                  : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-5 text-gray-600 leading-7">
                  {item.in}
                </p>
              </div>
              <hr />
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Page;