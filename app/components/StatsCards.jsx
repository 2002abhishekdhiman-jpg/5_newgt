import { FaUserAstronaut } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import { GrUserManager } from "react-icons/gr";

export default function StatsCards() {
  const stats = [
    {
      icon: <FaUserAstronaut />,
      title: "50,000+",
      subtitle: "Abroad Trips",
      description:
        "For the last decade, GT Holidays have organized more than 50,000 international itineraries.",
    },
    {
      icon: <IoLocationOutline />,
      title: "Handcrafted",
      subtitle: "Experiences",
      description:
        "Each and every itinerary is customized according to the taste of the customers.",
    },
    {
      icon: <GrUserManager />,
      title: "Extremely Happy",
      subtitle: "Travellers",
      description:
        "GT Holidays holds record of great customer satisfaction and all customers are retained with us.",
    },
  ];

  return (
    <section className="bg-[#f7f7f7] py-16 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white border border-gray-100 shadow-sm rounded-sm p-10 text-center hover:shadow-lg transition-all duration-300"
          >
            <div className="flex justify-center mb-6 text-[#f0b800] text-[90px]">
              {item.icon}
            </div>

            <h3 className="text-[28px] leading-tight font-serif text-[#2c2c2c]">
              {item.title}
            </h3>

            <h4 className="text-[28px] leading-tight font-serif text-[#2c2c2c] mb-5">
              {item.subtitle}
            </h4>

            <p className="text-gray-500 text-[15px] leading-7">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}