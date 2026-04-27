import { Heart, UserPlus, MessageSquare } from "lucide-react";

const NotificationSidebar = ({ isOpen }) => {
  const notifications = [
    {
      id: 1,
      type: "like",
      user: "Johnson smith",
      avatar: "https://i.pravatar.cc/150?u=11",
      time: "2h",
      content: "liked your post",
    },
    {
      id: 2,
      type: "follow",
      user: "James Lewis",
      avatar: "https://i.pravatar.cc/150?u=12",
      time: "4h",
      content: "started following you",
      hasFollow: true,
    },
    {
      id: 3,
      type: "comment",
      user: "Monroe Parker",
      avatar: "https://i.pravatar.cc/150?u=1",
      time: "5h",
      content: "commented: Great photo! 😍",
    },
    {
      id: 4,
      type: "like",
      user: "Martin Gray",
      avatar: "https://i.pravatar.cc/150?u=15",
      time: "8h",
      content: "liked your story",
    },
  ];

  return (
    <div
      className={`fixed inset-y-0 left-[72px] w-[350px] bg-white dark:bg-slate-900 shadow-2xl z-45 transition-transform duration-300 ease-in-out border-l border-slate-100 dark:border-slate-800 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex flex-col h-full">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Notifications
          </h2>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar">
          <div className="px-6 py-2 border-t border-slate-100 dark:border-slate-800">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
              Earlier
            </h3>
          </div>

          <div className="mt-2">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={notif.avatar}
                      alt=""
                      className="w-11 h-11 rounded-full object-cover"
                    />
                    <div
                      className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center text-white
                      ${notif.type === "like" ? "bg-red-500" : notif.type === "follow" ? "bg-blue-500" : "bg-green-500"}`}
                    >
                      {notif.type === "like" && (
                        <Heart size={10} fill="currentColor" />
                      )}
                      {notif.type === "follow" && <UserPlus size={10} />}
                      {notif.type === "comment" && (
                        <MessageSquare size={10} fill="currentColor" />
                      )}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-slate-900 dark:text-slate-100 leading-tight">
                      <span className="font-bold">{notif.user}</span>{" "}
                      {notif.content}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{notif.time}</p>
                  </div>
                </div>
                {notif.hasFollow && (
                  <button className="bg-blue-500 text-white px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-blue-600 transition-colors">
                    Follow
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationSidebar;
