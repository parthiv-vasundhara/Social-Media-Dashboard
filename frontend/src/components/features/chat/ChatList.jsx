import { IoIosSettings, IoIosSearch } from "react-icons/io";

const ChatList = ({ chats, activeChat, onChatSelect }) => {
  return (
    <div className="md:w-[360px] relative border-r dark:border-slate-700 top-0 left-0 max-md:fixed max-md:w-5/6 max-md:h-screen h-screen bg-white dark:bg-slate-900 z-50 max-md:shadow max-md:-translate-x-full flex flex-col">
      {/* Header */}
      <div className="p-4 space-y-4 border-b border-slate-200 dark:border-slate-800 mb-2 shrink-0">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Chats
          </h2>
          <div className="flex items-center gap-2 text-slate-500">
            <IoIosSettings
              size={20}
              className="cursor-pointer hover:text-slate-700 dark:hover:text-slate-300"
            />
          </div>
        </div>
        <div className="relative">
          <IoIosSearch
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Search"
            className="w-full bg-slate-100 dark:bg-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            id="search-chat-user"
          />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto no-scrollbar scroll-smooth">
        {chats.map((chat) => (
          <div
            key={chat.id}
            onClick={() => onChatSelect(chat)}
            className={`flex items-center gap-3 p-4 cursor-pointer transition-colors border-b border-slate-50 dark:border-slate-800/50 ${
              activeChat?.id === chat.id
                ? "bg-blue-50 dark:bg-blue-900/20"
                : "hover:bg-slate-50 dark:hover:bg-slate-800/50"
            }`}
          >
            <div className="relative shrink-0">
              <img
                src={chat.avatar}
                alt={chat.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              {chat.online && (
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-slate-900 rounded-full"></span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                  {chat.name}
                </h4>
                <span className="text-[10px] text-slate-500">{chat.time}</span>
              </div>
              <p
                className={`text-xs truncate ${chat.unread ? "font-bold text-slate-900 dark:text-slate-100" : "text-slate-500"}`}
              >
                {chat.lastMessage}
              </p>
            </div>
            {chat.unread && (
              <div className="w-2 h-2 bg-blue-500 rounded-full shrink-0"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatList;
