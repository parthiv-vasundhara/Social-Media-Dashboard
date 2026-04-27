import {
  IoMdPerson,
  IoMdBookmark,
  IoMdSettings,
  IoMdLogOut,
} from "react-icons/io";
import avatar from "../../../assets/images/avatar/avatar-3.webp";
import { Link } from "react-router-dom";

const ProfileDropdown = () => {
  const menuItems = [
    { icon: <IoMdPerson size={20} />, label: "Profile" },
    { icon: <IoMdBookmark size={20} />, label: "Upgrade" },
    { icon: <IoMdSettings size={20} />, label: "Account Setting" },
    { icon: <IoMdLogOut size={20} />, label: "Logout" },
  ];

  return (
    <div className="bg-white sm:w-64 w-full shadow-lg border border-border2 rounded-xl overflow-hidden max-md:top-auto! max-md:bottom-16 dark:bg-dark2 absolute bottom-full left-0 opacity-0 translate-y-5 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 ease-out z-50">
      <div className="w-full h-1.5 bg-linear-to-r to-purple-500 via-red-500 from-pink-500"></div>

      <div className="profile-info">
        {/* Profile Info */}
        <div className="flex flex-col gap-1 p-4">
          <div className="w-8 h-8 rounded-full overflow-hidden">
            <img
              src={avatar}
              alt="avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="text-base font-semibold">Monroe Parker</h3>
          <p className="text-gray-400 dark:text-white/80 leading-none">
            @monroe
          </p>

          {/* Stats */}
          <div className="flex gap-4 text-[13px] mt-3">
            <div className="flex items-center gap-1">
              <strong>620K</strong>
              <span className="text-gray-400 dark:text-white/80">
                Following
              </span>
            </div>
            <div className="flex items-center gap-1">
              <strong>38k</strong>
              <span className="text-gray-400 dark:text-white/80">
                Followers
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="opacity-60" />

        {/* Menu Items */}
        <nav className="flex flex-col gap-1 text-sm font-semibold p-2">
          {menuItems.map((item, index) => (
            <Link
              to={"#"}
              key={index}
              className="flex gap-3 rounded-md p-2 hover:bg-secondary"
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default ProfileDropdown;
