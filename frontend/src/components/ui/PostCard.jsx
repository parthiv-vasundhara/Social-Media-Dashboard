import {
  IoMdHeart,
  IoMdChatbubbles,
  IoMdSend,
  IoMdShare,
  IoMdArrowDropdown,
  IoMdMore,
} from "react-icons/io";

import { useState, useRef, useEffect } from "react";
import ProfileActionDropdown from "../features/profile/ProfileActionDropdown";

const PostCard = ({ post }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm mb-6 overflow-hidden">
      {/* Post Header */}
      <div className="p-4 flex items-center justify-between relative">
        <div className="flex items-center gap-3">
          <img
            src={post.userAvatar}
            alt={post.userName}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
              {post.userName}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {post.time}
            </p>
          </div>
        </div>
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className={`p-2 rounded-full transition-colors ${
              isDropdownOpen
                ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                : "text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-300"
            }`}
          >
            <IoMdMore size={20} className="rotate-90" />
          </button>

          {/* Dropdown Menu */}
          {isDropdownOpen && <ProfileActionDropdown />}
        </div>
      </div>

      {/* Post Image */}
      <div className="px-4">
        <div className="rounded-xl overflow-hidden aspect-video relative group">
          <img
            src={post.postImage}
            alt="Post content"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Action Bar */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 group cursor-pointer">
            <div className="p-2 rounded-full group-hover:bg-red-50 dark:group-hover:bg-red-900/20 transition-colors">
              <IoMdHeart
                size={22}
                className="text-slate-700 dark:text-slate-300 group-hover:text-red-500"
              />
            </div>
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {post.likes}
            </span>
          </div>
          <div className="flex items-center gap-1.5 group cursor-pointer">
            <div className="p-2 rounded-full group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors">
              <IoMdChatbubbles
                size={22}
                className="text-slate-700 dark:text-slate-300 group-hover:text-blue-500"
              />
            </div>
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {post.commentsCount}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-300">
            <IoMdSend size={20} />
          </button>
          <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-300">
            <IoMdShare size={20} />
          </button>
        </div>
      </div>

      {/* Comments Section */}
      <div className="px-4 pb-4 space-y-4">
        {post.comments?.map((comment, index) => (
          <div key={index} className="flex gap-3">
            <img
              src={comment.userAvatar}
              alt={comment.userName}
              className="w-8 h-8 rounded-full object-cover shrink-0"
            />
            <div className="flex-1">
              <p className="text-sm">
                <span className="font-bold text-slate-900 dark:text-slate-100 mr-2">
                  {comment.userName}
                </span>
                <span className="text-slate-700 dark:text-slate-300">
                  {comment.text}
                </span>
              </p>
            </div>
          </div>
        ))}

        <button className="flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors">
          <IoMdArrowDropdown size={14} />
          More Comment
        </button>

        {/* Add Comment */}
        <div className="flex items-center gap-3 pt-2">
          <img
            src="https://i.pravatar.cc/150?u=me"
            alt="My Avatar"
            className="w-8 h-8 rounded-full object-cover"
          />
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Add Comment...."
              className="w-full bg-slate-100 dark:bg-slate-800 rounded-full py-1.5 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              id={`comment-input-${post.id}`}
              name="comment-input"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 text-blue-500 text-xs font-bold hover:text-blue-600 px-2 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30">
              Replay
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
