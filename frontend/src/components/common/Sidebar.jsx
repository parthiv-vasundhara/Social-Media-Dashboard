import logo from "../../assets/images/common/logo.svg";
import logoIcon from "../../assets/images/common/logo-icon.webp";
import avatar from "../../assets/images/avatar/avatar-3.webp";
import { menuItems } from "../../data/menuItems";
import useAppNavigate from "../../hooks/useAppNavigate";
import ProfileDropdown from "../features/profile/ProfileDropdown";
import SearchSidebar from "../features/sidebar/SearchSidebar";
import NotificationSidebar from "../features/sidebar/NotificationSidebar";
import { useState, useRef, useEffect } from "react";
import { IoIosArrowForward } from "react-icons/io";

const Sidebar = () => {
  const { goTo } = useAppNavigate();
  const [activeDrawer, setActiveDrawer] = useState(null); // 'search' | 'notifications' | null
  const sidebarRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setActiveDrawer(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMenuClick = (label, href) => {
    if (label.toLowerCase() === "search") {
      setActiveDrawer(activeDrawer === "search" ? null : "search");
    } else if (label.toLowerCase() === "notifications") {
      setActiveDrawer(
        activeDrawer === "notifications" ? null : "notifications",
      );
    } else {
      setActiveDrawer(null);
      if (href) goTo(href);
    }
  };

  return (
    <div className="relative z-50" ref={sidebarRef}>
      <div
        className={`sidebar-part fixed left-0 top-0 h-screen border-r border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between transition-all duration-300 z-50 ${
          activeDrawer ? "w-[72px]" : "w-20 xl:w-64"
        }`}
      >
        <div className="space-y-6">
          {/* Logo */}
          <div className="logo-body pt-5 flex justify-center overflow-hidden">
            <img
              src={activeDrawer ? logoIcon : logo}
              alt="logo"
              className="h-8 shrink-0"
            />
          </div>

          {/* Menu Items */}
          <nav className="space-y-2">
            {menuItems.map(({ label, icon, href }, index) => {
              const Icon = icon;
              const isActive = window.location.pathname === href;
              const isDrawerActive = activeDrawer === label.toLowerCase();
              return (
                <div
                  className={`flex items-center gap-4 rounded-lg cursor-pointer transition-all hover:bg-gray-100 dark:hover:bg-slate-800 font-medium capitalize relative ${
                    isActive || isDrawerActive ? "text-white" : "text-white/50"
                  } ${activeDrawer ? "py-3 justify-center" : "p-3"}`}
                  // className={`flex items-center gap-4 p-3 rounded-lg cursor-pointer transition-all hover:bg-gray-100 dark:hover:bg-slate-800 font-medium capitalize relative ${
                  //   isActive || isDrawerActive
                  //     ? "text-blue-500 bg-blue-50 dark:bg-blue-900/20"
                  //     : "text-slate-600 dark:text-slate-400"
                  // }`}
                  key={index}
                  onClick={() => handleMenuClick(label, href)}
                >
                  <div className="relative">
                    <Icon
                      size={24}
                      className={`${
                        isActive || isDrawerActive
                          ? "text-white"
                          : "text-white/50"
                      }`}
                    />
                    {/* {label.toLowerCase() === "notifications" && (
                      <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    )} */}
                  </div>
                  <span
                    className={`text-[15px] transition-opacity duration-200 ${
                      activeDrawer ? "hidden" : "hidden xl:block"
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </nav>
        </div>

        {/* More Button */}
        <div className="profile-info mt-auto flex items-center gap-3 py-3 px-2 group cursor-pointer relative">
          <img
            src={avatar}
            alt="avatar"
            className="rounded-full w-8 h-8 shrink-0 object-cover border border-slate-700"
          />
          <span
            className={`font-semibold text-sm transition-opacity duration-200 ${
              activeDrawer
                ? "opacity-0 invisible w-0"
                : "hidden xl:block opacity-100 visible"
            }`}
          >
            Monroe Parker
          </span>
          <IoIosArrowForward
            className={`text-xl ml-auto duration-300 group-hover:-rotate-90 transition-all ${
              activeDrawer
                ? "opacity-0 invisible"
                : "hidden xl:block opacity-100 visible"
            }`}
            size={18}
          />

          {!activeDrawer && <ProfileDropdown />}
        </div>
      </div>

      {/* Drawers */}
      <SearchSidebar
        isOpen={activeDrawer === "search"}
        onClose={() => setActiveDrawer(null)}
      />
      <NotificationSidebar
        isOpen={activeDrawer === "notifications"}
        onClose={() => setActiveDrawer(null)}
      />
    </div>
  );
};

export default Sidebar;
