import { IoMdPerson, IoMdLock, IoMdNotifications } from "react-icons/io";
import { Link, useLocation } from "react-router-dom";
import { ROUTES } from "../../routes/routes";

const SettingsLayout = ({ children }) => {
  const { pathname } = useLocation();

  const menuItems = [
    {
      id: "profile",
      label: "Edit Profile",
      icon: IoMdPerson,
      href: ROUTES.UPDATE_PROFILE,
    },
    {
      id: "password",
      label: "Security & Password",
      icon: IoMdLock,
      href: ROUTES.UPDATE_PASSWORD,
    },
    {
      id: "notifications",
      label: "Notifications",
      icon: IoMdNotifications,
      href: ROUTES.SETTINGS,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 h-full">
      <div className="flex flex-col md:flex-row gap-8 h-full">
        <div className="w-full md:w-64 shrink-0">
          <h1 className="text-2xl font-medium text-slate-900 dark:text-slate-100 mb-6">
            Settings
          </h1>
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.id}
                  to={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
                    isActive
                      ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex-1 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
};

export default SettingsLayout;
