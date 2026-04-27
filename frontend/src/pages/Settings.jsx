import { useState } from "react";
import SettingsLayout from "../components/layouts/SettingsLayout";
import {
  IoMdNotificationsOutline,
  IoMdLock,
  IoMdGlobe,
  IoIosArrowForward,
} from "react-icons/io";

const Settings = () => {
  const [notifications, setNotifications] = useState({
    push: true,
    email: false,
    mentions: true,
    likes: true,
  });

  const toggleNotification = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const settingSections = [
    {
      title: "Notifications",
      icon: IoMdNotificationsOutline,
      items: [
        { id: "push", label: "Push Notifications", type: "toggle" },
        { id: "email", label: "Email Notifications", type: "toggle" },
        { id: "mentions", label: "Mentions", type: "toggle" },
      ],
    },
    {
      title: "Privacy & Safety",
      icon: IoMdLock,
      items: [
        {
          id: "account_privacy",
          label: "Private Account",
          type: "toggle",
          value: false,
        },
        {
          id: "activity_status",
          label: "Show Activity Status",
          type: "toggle",
          value: true,
        },
        { id: "blocked", label: "Blocked Accounts", type: "link" },
      ],
    },
    {
      title: "Account Preferences",
      icon: IoMdGlobe,
      items: [
        {
          id: "language",
          label: "Language",
          value: "English (US)",
          type: "select",
        },
        {
          id: "sensitive",
          label: "Sensitive Content",
          value: "Standard",
          type: "select",
        },
      ],
    },
  ];

  return (
    <SettingsLayout>
      <div className="p-6 md:p-8">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-8">
          General Settings
        </h2>

        <div className="space-y-10">
          {settingSections.map((section) => (
            <div key={section.title}>
              <div className="flex items-center gap-2 mb-4 text-slate-900 dark:text-slate-100">
                <section.icon size={20} className="text-blue-500" />
                <h3 className="font-bold">{section.title}</h3>
              </div>
              <div className="space-y-1">
                {section.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between py-4 border-b border-slate-50 dark:border-slate-800 last:border-0"
                  >
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      {item.label}
                    </span>

                    {item.type === "toggle" && (
                      <button
                        onClick={() => toggleNotification(item.id)}
                        className={`w-11 h-6 rounded-full transition-colors relative ${
                          notifications[item.id] || item.value
                            ? "bg-blue-500"
                            : "bg-slate-200 dark:bg-slate-700"
                        }`}
                      >
                        <div
                          className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                            notifications[item.id] || item.value
                              ? "translate-x-5"
                              : "translate-x-0"
                          }`}
                        />
                      </button>
                    )}

                    {item.type === "link" && (
                      <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                        <IoIosArrowForward size={20} />
                      </button>
                    )}

                    {item.type === "select" && (
                      <button className="flex items-center gap-1 text-sm font-bold text-blue-500 hover:text-blue-600">
                        {item.value} <IoIosArrowForward size={16} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SettingsLayout>
  );
};

export default Settings;
