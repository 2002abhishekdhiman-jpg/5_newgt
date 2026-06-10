// app/components/DestinationGrid.jsx

import Image from "next/image";
import Link from "next/link";

const destinations = [
  {
    title: "India Tour Packages",
    tours: "98 tours",
    image:
      "https://gtholidays-in-files.s3.ap-south-1.amazonaws.com/wp-content/uploads/2022/03/28074158/India-Tour-Packages-770x375.webp",
    link: "https://www.gtholidays.in/packages/india/",
    large: true,
  },
  {
    title: "International Tour Packages",
    tours: "362 tours",
    image:
      "https://gtholidays-in-files.s3.ap-south-1.amazonaws.com/wp-content/uploads/2022/03/07112414/International-Tour-Package-by-GT-Holiday-370x375.webp",
    link: "https://www.gtholidays.in/packages/international/",
  },
  {
    title: "International Honeymoon Packages",
    tours: "17 tours",
    image:
      "https://gtholidays-in-files.s3.ap-south-1.amazonaws.com/wp-content/uploads/2022/02/28171634/International-Honeymoon-Packages-370x375.jpg",
    link: "https://www.gtholidays.in/packages/international/honeymoon-packages/",
  },
  {
    title: "Europe Tour Packages",
    tours: "144 tours",
    image:
      "https://gtholidays-in-files.s3.ap-south-1.amazonaws.com/wp-content/uploads/2022/03/01094205/Europe-tour-package-by-GT-Holiday-370x375.webp",
    link: "https://www.gtholidays.in/packages/international/europe/",
  },
  {
    title: "Educational Tour Packages",
    tours: "15 tours",
    image:
      "https://gtholidays-in-files.s3.ap-south-1.amazonaws.com/wp-content/uploads/2022/03/23044905/Educational-Tour-Packages-370x375.webp",
    link: "https://www.gtholidays.in/packages/international/educational-tour-packages/",
  },
];

export default function Destination() {
  return (
    <div>
      <h1 className="text-black px-50 py-10 text-3xl max-[700px]:text-2xl">Popular Packages</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 w-[80%] m-auto">
        {destinations.map((item, index) => (
          <Link
            href={item.link}
            key={index}
            className={`relative overflow-hidden rounded-2xl group cursor-pointer
              ${item.large
                ? "md:col-span-2 md:row-span-1 h-[420px]"
                : "h-full"
              }`}
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.title}
              
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all duration-300" />

            {/* Content */}
            <div className="absolute top-[50%] left-[50%] z-10 text-white">
              <h3 className="text-xl md:text-2xl font-bold">
                {item.title}
              </h3>
              <p className="text-sm mt-1">{item.tours}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}