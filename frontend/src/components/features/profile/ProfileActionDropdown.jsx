import {
  IoMdBookmark,
  IoMdNotificationsOff,
  IoMdFlag,
  IoMdShare,
  IoMdPerson,
} from "react-icons/io";

const ProfileActionDropdown = () => {
  return (
    <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 overflow-hidden z-50 animate-in fade-in zoom-in duration-150 p-2">
      <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-lg transition-colors">
        <IoMdBookmark size={18} />
        Add to favorites
      </button>
      <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-lg transition-colors">
        <IoMdNotificationsOff size={18} />
        Mute notifications
      </button>
      <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-lg transition-colors">
        <IoMdFlag size={18} />
        Report post
      </button>
      <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-lg transition-colors">
        <IoMdShare size={18} />
        Share profile
      </button>
      <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors mt-1">
        <IoMdPerson size={18} />
        Unfollow
      </button>
    </div>
  );
};

export default ProfileActionDropdown;
