import { useEffect, useRef } from "react";
import {
  IoMdCall,
  IoMdInformationCircleOutline,
  IoMdAdd,
  IoMdVideocam,
  IoMdHappy,
  IoMdHeartEmpty,
  IoIosSend,
} from "react-icons/io";

const ChatWindow = ({ activeChat }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeChat]);

  if (!activeChat) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <p className="text-slate-500">Select a chat to start messaging</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-50 dark:bg-slate-950 h-full relative">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src={activeChat.avatar}
              alt={activeChat.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            {activeChat.online && (
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white dark:border-slate-900 rounded-full"></span>
            )}
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-tight">
              {activeChat.name}
            </h4>
            <p className="text-[10px] text-green-500 font-medium">Online</p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-slate-500">
          <IoMdCall
            size={20}
            className="cursor-pointer hover:text-slate-700 dark:hover:text-slate-300"
          />
          <IoMdVideocam
            size={20}
            className="cursor-pointer hover:text-slate-700 dark:hover:text-slate-300"
          />
          <IoMdInformationCircleOutline
            size={20}
            className="cursor-pointer hover:text-slate-700 dark:hover:text-slate-300"
          />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 min-h-0 overflow-y-auto p-6 no-scrollbar">
        {/* Profile Summary in Chat */}
        <div className="flex flex-col items-center py-8 space-y-3 mb-4">
          <img
            src={activeChat.avatar}
            alt={activeChat.name}
            className="w-24 h-24 rounded-full object-cover border-4 border-white dark:border-slate-900 shadow-sm"
          />
          <div className="text-center">
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              {activeChat.name}
            </h3>
            <p className="text-sm text-slate-500">
              @{activeChat.name.toLowerCase().replace(" ", "")}
            </p>
          </div>
          <button className="px-4 py-1.5 bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg text-sm font-bold hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">
            View profile
          </button>
        </div>

        {/* Message Bubbles */}
        <div className="flex flex-col space-y-4">
          {/* Incoming */}
          <div className="flex items-end gap-2 max-w-[80%]">
            <img
              src={activeChat.avatar}
              alt={activeChat.name}
              className="w-8 h-8 rounded-full object-cover shrink-0"
            />
            <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-bl-none shadow-sm text-sm text-slate-800 dark:text-slate-200">
              Hi, I'm John
            </div>
          </div>

          {/* Outgoing */}
          <div className="flex items-end gap-2 max-w-[80%] self-end">
            <div className="bg-blue-500 p-3 rounded-2xl rounded-br-none shadow-sm text-sm text-white">
              I'm Lisa. welcome John
            </div>
            <img
              src="https://i.pravatar.cc/150?u=me"
              alt={activeChat.name}
              className="w-8 h-8 rounded-full object-cover shrink-0"
            />
          </div>

          {/* Date Separator */}
          <div className="flex justify-center">
            <span className="text-[10px] text-slate-500 bg-slate-100 dark:bg-slate-900 px-3 py-1 rounded-full">
              April 8, 2023, 6:30 AM
            </span>
          </div>

          {/* Incoming Long */}
          <div className="flex items-end gap-2 max-w-[80%]">
            <img
              src={activeChat.avatar}
              alt={activeChat.name}
              className="w-8 h-8 rounded-full object-cover shrink-0"
            />
            <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-bl-none shadow-sm text-sm text-slate-800 dark:text-slate-200">
              I'm selling a photo of a sunset. It's a print on canvas, signed by
              the photographer. Do you like it? 😊
            </div>
          </div>
          <div className="flex items-end gap-2 max-w-[80%]">
            <img
              src={activeChat.avatar}
              alt={activeChat.name}
              className="w-8 h-8 rounded-full object-cover shrink-0"
            />
            <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-bl-none shadow-sm text-sm text-slate-800 dark:text-slate-200">
              I'm selling a photo of a sunset. It's a print on canvas, signed by
              the photographer. Do you like it? 😊
            </div>
          </div>
          <div className="flex items-end gap-2 max-w-[80%]">
            <img
              src={activeChat.avatar}
              alt={activeChat.name}
              className="w-8 h-8 rounded-full object-cover shrink-0"
            />
            <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-bl-none shadow-sm text-sm text-slate-800 dark:text-slate-200">
              I'm selling a photo of a sunset. It's a print on canvas, signed by
              the photographer. Do you like it? 😊
            </div>
          </div>
          <div className="flex items-end gap-2 max-w-[80%]">
            <img
              src={activeChat.avatar}
              alt={activeChat.name}
              className="w-8 h-8 rounded-full object-cover shrink-0"
            />
            <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-bl-none shadow-sm text-sm text-slate-800 dark:text-slate-200">
              I'm selling a photo of a sunset. It's a print on canvas, signed by
              the photographer. Do you like it? 😊
            </div>
          </div>

          {/* Outgoing with Image */}
          <div className="flex flex-col items-end space-y-2 self-end">
            <div className="flex items-end gap-2 max-w-[80%]">
              <div className="bg-blue-500 p-3 rounded-2xl rounded-br-none shadow-sm text-sm text-white">
                Wow, it's beautiful. How much? 😍
              </div>
              <img
                src="https://i.pravatar.cc/150?u=me"
                alt={activeChat.name}
                className="w-8 h-8 rounded-full object-cover shrink-0"
              />
            </div>
            <div className="w-64 aspect-video rounded-2xl overflow-hidden shadow-md">
              <img
                src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=500&auto=format&fit=crop&q=60"
                alt={activeChat.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <button className="p-2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
            <IoMdAdd size={22} />
          </button>
          <button className="p-2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
            <IoMdHappy size={22} />
          </button>
          <div className="flex-1 bg-slate-100 dark:bg-slate-800 rounded-full px-4 py-2 flex items-center gap-2">
            <input
              type="text"
              placeholder="Write your message"
              className="flex-1 bg-transparent text-sm focus:outline-none"
              id="message"
            />
            <button className="text-blue-500 hover:text-blue-600">
              <IoIosSend size={18} />
            </button>
          </div>
          <button className="p-2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
            <IoMdHeartEmpty size={22} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
