import React from "react";
import {
  Mail,
  MapPin,
  Phone,
  Twitter,
  Instagram,
  Linkedin,
  Send,
} from "lucide-react";

export default function ContactPageLight() {
  return (
    <div className="min-h-screen bg-white text-gray-800 flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans">
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-linear-to-br from-cyan-400 to-blue-600 rounded-full blur-[120px] opacity-30 pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-linear-to-tr from-purple-500 to-pink-600 rounded-full blur-[120px] opacity-30 pointer-events-none" />

      <div className="relative z-10 w-full max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 tracking-tight text-black">
            Contact Us
          </h1>
          <p className="text-gray-500 text-lg">
            Any question or remarks? Just write us a message!
          </p>
        </div>

        <div className="bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row p-3">
          <div className="bg-slate-100 text-black backdrop-blur-md rounded-2xl p-10 flex flex-col justify-between w-full md:w-1/3 relative overflow-hidden">
            <div className="absolute top-10 right-10 w-24 h-24 bg-pink-500 rounded-full blur-[50px] opacity-40 pointer-events-none"></div>
            <div className="absolute bottom-10 left-10 w-24 h-24 bg-cyan-500 rounded-full blur-[50px] opacity-30 pointer-events-none"></div>

            <div>
              <h2 className="text-2xl font-semibold mb-8 text-black">
                Contact Information
              </h2>
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <Mail className="w-6 h-6 text-black" />
                  <span className="text-gray-700">ayushbangar04@gmail.com</span>
                </div>
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-black" />
                  <span className="text-gray-700">Mumbai, India.</span>
                </div>
              </div>
            </div>

            <div className="flex space-x-6 mt-12 md:mt-0">
              <a
                href="#"
                className="p-2 bg-transparent hover:bg-white/10 rounded-full transition duration-300"
              >
                <Twitter className="w-5 h-5 text-cyan-400" />
              </a>
              <a
                href="#"
                className="p-2 bg-transparent hover:bg-white/10 rounded-full transition duration-300"
              >
                <Instagram className="w-5 h-5 text-pink-500" />
              </a>
              <a
                href="#"
                className="p-2 bg-transparent hover:bg-white/10 rounded-full transition duration-300"
              >
                <Linkedin className="w-5 h-5 text-blue-500" />
              </a>
            </div>
          </div>

          <div className="w-full md:w-2/3 p-10 md:pl-16">
            <form className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="relative">
                  <input
                    type="text"
                    id="firstName"
                    className="peer w-full bg-transparent border-b border-gray-300 focus:border-black text-gray-900 py-2 focus:outline-none transition-colors placeholder-transparent"
                    placeholder="First Name"
                  />
                  <label
                    htmlFor="firstName"
                    className="absolute left-0 -top-3.5 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-gray-600 peer-focus:text-sm"
                  >
                    First Name
                  </label>
                </div>
                <div className="relative">
                  <input
                    type="text"
                    id="lastName"
                    className="peer w-full bg-transparent border-b border-gray-300 focus:border-black text-gray-900 py-2 focus:outline-none transition-colors placeholder-transparent"
                    placeholder="Last Name"
                  />
                  <label
                    htmlFor="lastName"
                    className="absolute left-0 -top-3.5 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-gray-600 peer-focus:text-sm"
                  >
                    Last Name
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    className="peer w-full bg-transparent border-b border-gray-300 focus:border-black text-gray-900 py-2 focus:outline-none transition-colors placeholder-transparent"
                    placeholder="Email"
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-0 -top-3.5 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-gray-600 peer-focus:text-sm"
                  >
                    Email
                  </label>
                </div>
                <div className="relative">
                  <input
                    type="tel"
                    id="phone"
                    className="peer w-full bg-transparent border-b border-gray-300 focus:border-black text-gray-900 py-2 focus:outline-none transition-colors placeholder-transparent"
                    placeholder="Phone"
                    defaultValue="+91 "
                  />
                  <label
                    htmlFor="phone"
                    className="absolute left-0 -top-3.5 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-gray-600 peer-focus:text-sm"
                  >
                    Phone Number
                  </label>
                </div>
              </div>

              <div className="pt-4">
                <p className="text-gray-800 mb-4 font-bold">Select Subject?</p>
                <div className="flex flex-wrap gap-6">
                  {[
                    "General Inquiry",
                    "Brand Identity",
                    "UI/UX",
                    "Packaging Design",
                  ].map((option) => (
                    <label
                      key={option}
                      className="flex items-center cursor-pointer space-x-2"
                    >
                      <input
                        type="radio"
                        name="subject"
                        className="accent-black w-4 h-4 cursor-pointer"
                      />
                      <span className="text-sm text-gray-600 hover:text-black transition">
                        {option}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="relative pt-4">
                <input
                  type="text"
                  id="message"
                  className="peer w-full bg-transparent border-b border-gray-300 focus:border-black text-gray-900 py-2 focus:outline-none transition-colors placeholder-transparent"
                  placeholder="Message"
                />
                <label
                  htmlFor="message"
                  className="absolute left-0 top-0.5 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-6 peer-focus:top-0.5 peer-focus:text-gray-600 peer-focus:text-sm"
                >
                  Message
                </label>
                <p className="text-gray-400 text-sm mt-1">
                  Write your message..
                </p>
              </div>

              <div className="flex justify-end pt-6 relative">
                <div className="hidden md:block absolute right-40 bottom-10 opacity-30">
                  <svg
                    width="100"
                    height="40"
                    viewBox="0 0 100 40"
                    fill="none"
                    stroke="black"
                    strokeDasharray="4 4"
                  >
                    <path d="M0 40 Q 50 40 50 20 T 100 0" />
                  </svg>
                </div>
                <button
                  type="submit"
                  className="bg-black hover:bg-gray-800 text-white px-10 py-3 rounded-lg shadow-xl flex items-center space-x-2 transition transform hover:scale-105"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4 ml-1" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
