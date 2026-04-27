import { useState } from "react";
import ChatList from "../components/features/chat/ChatList";
import ChatWindow from "../components/features/chat/ChatWindow";
import { chats } from "../data/chats";

const Messages = () => {
  const [activeChat, setActiveChat] = useState(chats[2]);

  return (
    <div className="flex h-screen overflow-hidden">
      <ChatList
        chats={chats}
        activeChat={activeChat}
        onChatSelect={setActiveChat}
      />
      <div className="flex-1 hidden md:block">
        <ChatWindow activeChat={activeChat} />
      </div>
    </div>
  );
};

export default Messages;
