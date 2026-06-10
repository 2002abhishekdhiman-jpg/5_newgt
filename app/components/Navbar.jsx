"use client";

import Link from "next/link";

export default function Navbar() {
  const companyLinks = [
    "About",
    "History",
    "Awards",
    "Media",
    "Terminals",
    "Careers",
    "Blogs",
    "FAQs",
  ];

  return (
    <nav className="bg-white z-1000 shadow-md bg-yellow-600">

      <div className="px-5 flex items-center text-white font-bold h-[5rem] bg-[#222]">
        mail@gtholidays.in
      </div>
      <div className="flex items-center h-auto py-5 justify-between max-w-[95%] mx-auto px-1">
        {/* LOGO  */}
        <div className="text-white max-[500px]:px-0 max-[500px]:py-1 max-[500px]:w-30 items-center px-6 py-4 flex flex-col  item-center justify-center bg-black w-50">
          <p className="max-[1090px]:text-[15px] max-[1200px]:text-[16px] text-2xl font-bold">gt holidays</p>
          <p className="max-[1090px]:text-[5px] text-[0.6rem] max-[1200px]:text-[10px]">travel, world class</p>
        </div>

        <ul className="max-[1080px]:hidden flex items-center justify-center gap-8 h-16 font-medium text-white 700">
          <li className="hover:bg-black py-[2.5em] px-[0.5rem]">
            <Link href="/" className="hover:text-blue-600 transition">
              Home
            </Link>
          </li>

          {/* Company Dropdown */}
          <li className="relative group hover:bg-black py-[2.5em] px-[0.5rem]">
            <button className="hover:text-blue-600 transition">
              Company
            </button>

            <div className="absolute left-0 top-full invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-300 bg-white shadow-lg rounded-md min-w-[200px] py-2 z-50">
              {companyLinks.map((item) => (
                <Link
                  key={item}
                  href={`/${item.toLowerCase()}`}
                  className="block px-4 text-sm py-2 text-black hover:bg-gray-100 hover:text-blue-600"
                >
                  {item}
                </Link>
              ))}
            </div>
          </li>

          <li className="hover:bg-black py-[2.5em] px-[0.5rem]">
            <Link
              href="/grouptours"
              className="hover:text-blue-600 transition"
            >
              Group Tours
            </Link>
          </li>

          <li className="hover:bg-black py-[2.5em] px-[0.5rem]">
            <Link href="/packages" className="hover:text-blue-600 transition">
              Packages
            </Link>
          </li>

          <li className="hover:bg-black py-[2.5em] px-[0.5rem]">
            <Link href="/india" className="hover:text-blue-600 transition">
              India
            </Link>
          </li>

          <li className="hover:bg-black py-[2.5em] px-[0.5rem]">
            <Link href="/honeymoon" className="hover:text-blue-600 transition">
              Honeymoon
            </Link>
          </li>

          <li className="hover:bg-black py-[2.5em] px-[0.5rem]">
            <Link href="/wedding" className="hover:text-blue-600 transition">
              Wedding
            </Link>
          </li>

          <li className="hover:bg-black py-[2.5em] px-[0.5rem]">
            <Link href="/contact" className="hover:text-blue-600 transition">
              Contact
            </Link>
          </li>
        </ul>
        {/* Number */}
        <div className="hover:scale-105 text-white transition duration-300 max-[500px]:text-[7px] bg-black px-5 py-2">+91 9856325879</div>
      </div>
    </nav>
  );
}