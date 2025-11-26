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
import DockWrapper from "@/components/DockWrapper";

export default function ContactPageLight() {
  return (
    <div className="min-h-screen bg-white text-gray-800 flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans">
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-linear-to-br from-cyan-400 to-blue-600 rounded-full blur-[120px] opacity-30 pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-linear-to-tr from-purple-500 to-pink-600 rounded-full blur-[120px] opacity-30 pointer-events-none" />
      <DockWrapper />

      <div className="relative z-10 w-full max-w-6xl mt-20">
        <div className="bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl overflow-hidden shadow-2xl p-3">
          <div className="flex justify-between">
            <div
              id="aboutBar"
              className="bar flex gap-2 transition-all duration-100  rounded-t-xl"
            >
              <div className=" w-4 h-4 border border-white rounded-full cursor-pointer bg-[#FF1D25]"></div>
              <div className=" w-4 h-4 border border-white rounded-full cursor-pointer bg-[#FF931E]"></div>
              <div className=" w-4 h-4 border border-white rounded-full cursor-pointer bg-[#8CC63F]"></div>
            </div>
          </div>
          <div className="w-full p-10 md:pl-16">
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
                <p className="text-gray-800 mb-4 font-bold">Subject?</p>
                <div className="flex flex-wrap gap-6">
                  {[
                    "Connect with me",
                    "Full Stack",
                    "Photo/Video",
                    "Sanskriti",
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
                <div className="hidden md:block absolute right-52 bottom-0 opacity-30">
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
