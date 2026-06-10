import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function Form() {
  return (
    <section
      className="bg-[#f3f3f3] py-16"
      style={{
        backgroundImage:
          "url('https://www.gtholidays.in/wp-content/themes/gtholidays/img/world-map.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* Left Side */}
          <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl font-serif mb-12 text-black">
              Stay Connected
            </h2>

            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-white shadow flex items-center justify-center">
                <FaPhoneAlt className="text-[#0b2852]" />
              </div>

              <p className="mt-5 text-2xl text-[#7f7f7f]">
                +91 9940882200
              </p>

              <div className="w-40 border-t border-gray-300 my-8"></div>

              <div className="w-12 h-12 rounded-full bg-white shadow flex items-center justify-center">
                <FaEnvelope className="text-[#0b2852]" />
              </div>

              <p className="mt-5 text-2xl text-[#7f7f7f]">
                mail@gtholidays.in
              </p>
            </div>
          </div>

          {/* Right Side Form */}
          <div>
            <h2 className="text-3xl font-serif text-black mb-8">
              Book Your Dream Vacay Today!
            </h2>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Name *"
                className="w-full h-12 border border-gray-300 bg-white px-4 outline-none"
              />

              <input
                type="text"
                placeholder="City of Residence *"
                className="w-full h-10 border border-gray-300 bg-white px-4 outline-none"
              />

              <input
                type="email"
                placeholder="Email *"
                className="w-full h-10 border border-gray-300 bg-white px-4 outline-none"
              />

              <div className="flex">
                <div className="w-20 border border-r-0 border-gray-300 bg-white flex items-center justify-center">
                  🇮🇳 ▼
                </div>

                <input
                  type="tel"
                  placeholder="Phone Number *"
                  className="flex-1 h-10 border border-gray-300 bg-white px-4 outline-none"
                />
              </div>

              <div className="flex">
                <div className="w-20 border border-r-0 border-gray-300 bg-white flex items-center justify-center">
                  🇮🇳 ▼
                </div>

                <input
                  type="text"
                  placeholder="WhatsApp"
                  className="flex-1 h-10 border border-gray-300 bg-white px-4 outline-none"
                />
              </div>

              <input
                type="text"
                placeholder="Travel Destination *"
                className="w-full h-12 border border-gray-300 bg-white px-4 outline-none"
              />

              <input
                type="text"
                placeholder="Date of Travel *"
                className="w-full h-10 border border-gray-300 bg-white px-4 outline-none"
              />

              <input
                type="number"
                placeholder="No. of People *"
                className="w-full h-10 border border-gray-300 bg-white px-4 outline-none"
              />

              <input
                type="text"
                placeholder="Vacation Type *"
                className="w-full h-10 border border-gray-300 bg-white px-4 outline-none"
              />

              <div className="pt-4">
                <label className="block font-semibold text-black mb-2">
                  Captcha <span className="text-red-500">*</span>
                </label>

                <p className="mb-2 text-lg">7 + 5 =</p>

                <input
                  type="text"
                  className="w-full h-10 border border-gray-300 bg-white px-4 outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#f6c600] hover:bg-[#e8bb00] h-12 uppercase tracking-[5px] font-semibold text-black transition"
              >
                Submit
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}