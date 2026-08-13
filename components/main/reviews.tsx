'use client';

import { FaRegSmile, FaMicrophone } from "react-icons/fa";
import { IoMdAddCircle } from "react-icons/io";

const messageThread = [
  {
    sender: "Amit Sharma",
    avatar: "A",
    text: "Amazing cinematic reels and professional photography! Highly recommended. 🌟🌟🌟🌟🌟",
    time: "Yesterday 4:30 PM",
    isClient: true,
  },
  {
    sender: "Suraj Hapse",
    avatar: "S",
    text: "Thanks Amit! It was an absolute pleasure shooting your brand film. More projects coming soon! 🎥",
    time: "Yesterday 4:32 PM",
    isClient: false,
  },
  {
    sender: "Priya Desai",
    avatar: "P",
    text: "Loved the video quality and editing. The transition sync is crazy. Will book again! 🔥",
    time: "Today 10:15 AM",
    isClient: true,
  },
  {
    sender: "Suraj Hapse",
    avatar: "S",
    text: "Thank you Priya! Working on that reel editing style was super fun. Can't wait for the next shoot! ✌️",
    time: "Today 10:18 AM",
    isClient: false,
  },
  {
    sender: "Rahul Patil",
    avatar: "R",
    text: "Great experience, fast delivery and extremely creative angles. Suraj is the best in Pune! ⚡",
    time: "Today 1:24 PM",
    isClient: true,
  },
  {
    sender: "Suraj Hapse",
    avatar: "S",
    text: "Appreciate it Rahul! Fast delivery is our priority. Let's shoot again next month! 🚀",
    time: "Today 1:26 PM",
    isClient: false,
    status: "Read",
  },
];

export const Reviews = () => {
  return (
    <section
      id="reviews"
      className="flex flex-col items-center justify-center py-20 w-full"
    >
      <h2 className="text-[32px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 mb-2 drop-shadow-lg text-center select-none">
        Client Feedback
      </h2>
      <p className="text-sm md:text-base text-gray-300 mb-16 text-center max-w-lg px-4 leading-relaxed font-semibold">
        Real chats with real clients. See what they text about our creative services.
      </p>

      {/* iOS iMessage Phone Container */}
      <div className="w-full max-w-[500px] px-4 md:px-0 z-20">
        <div className="w-full rounded-[40px] liquid-glass border border-white/10 shadow-2xl flex flex-col overflow-hidden">
          
          {/* iMessage Top Header */}
          <div className="w-full bg-white/5 border-b border-white/10 py-4 px-6 flex flex-col items-center gap-1.5 relative">
            <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse absolute top-4 right-6 shadow-[0_0_8px_#22c55e]" />
            <div className="flex -space-x-3 mb-1 mt-2">
              <div className="w-9 h-9 rounded-full bg-purple-600 border border-white/20 flex items-center justify-center text-white text-xs font-black shadow shadow-purple-500/30">
                A
              </div>
              <div className="w-9 h-9 rounded-full bg-cyan-600 border border-white/20 flex items-center justify-center text-white text-xs font-black shadow shadow-cyan-500/30">
                P
              </div>
              <div className="w-9 h-9 rounded-full bg-pink-600 border border-white/20 flex items-center justify-center text-white text-xs font-black shadow shadow-pink-500/30">
                R
              </div>
            </div>
            <h3 className="text-xs font-extrabold text-white tracking-wider">Suraj Hapse Clients</h3>
            <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">iMessage Thread</span>
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 max-h-[460px] overflow-y-auto p-5 space-y-4 scrollbar-hidden">
            {messageThread.map((msg, index) => (
              <div key={index} className="flex flex-col">
                {/* Bubble Container */}
                <div
                  className={`flex items-end gap-2 max-w-[85%] ${
                    msg.isClient ? "self-start" : "self-end flex-row-reverse"
                  }`}
                >
                  {/* Sender Initial Bubble Icon */}
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-extrabold select-none shadow shrink-0 ${
                      msg.isClient
                        ? "bg-white/10 text-white border border-white/10"
                        : "bg-purple-600 text-white"
                    }`}
                  >
                    {msg.avatar}
                  </div>

                  {/* Message Bubble */}
                  <div className="flex flex-col gap-0.5">
                    {msg.isClient && (
                      <span className="text-[9px] text-gray-400 font-bold ml-2 select-none">
                        {msg.sender}
                      </span>
                    )}
                    <div
                      className={`px-4 py-2.5 rounded-[20px] text-xs md:text-sm font-medium leading-relaxed ${
                        msg.isClient
                          ? "bg-white/10 border border-white/5 text-white rounded-bl-sm"
                          : "bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-br-sm shadow-md"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>

                {/* Subtext info */}
                <span
                  className={`text-[8px] text-gray-500 mt-1 select-none font-bold ${
                    msg.isClient ? "self-start ml-10" : "self-end mr-10"
                  }`}
                >
                  {msg.time}
                  {msg.status && ` • ${msg.status}`}
                </span>
              </div>
            ))}
          </div>

          {/* iMessage Input Bar */}
          <div className="w-full bg-white/5 border-t border-white/10 py-3 px-4 flex items-center gap-3">
            <button className="text-gray-400 hover:text-white transition">
              <IoMdAddCircle className="text-2xl" />
            </button>
            <div className="flex-1 h-9 rounded-full bg-black/40 border border-white/10 px-4 flex items-center justify-between text-gray-400 text-xs">
              <span className="font-medium text-gray-500 select-none">iMessage</span>
              <div className="flex items-center gap-2">
                <FaRegSmile className="text-base cursor-pointer hover:text-white transition" />
                <FaMicrophone className="text-base cursor-pointer hover:text-white transition" />
              </div>
            </div>
            <div className="w-7 h-7 rounded-full bg-blue-500 text-white flex items-center justify-center shadow select-none cursor-pointer">
              <span className="text-[10px] font-black">↑</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
