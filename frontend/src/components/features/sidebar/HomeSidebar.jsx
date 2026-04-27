import { IoMdRefresh } from "react-icons/io";

export const Suggestions = () => {
  const users = [
    {
      id: 1,
      name: "Johnson Smith",
      subtitle: "Suggested For You",
      avatar: "https://i.pravatar.cc/150?u=11",
    },
    {
      id: 2,
      name: "James Lewis",
      subtitle: "Followed By Johnson",
      avatar: "https://i.pravatar.cc/150?u=12",
    },
    {
      id: 3,
      name: "John Michael",
      subtitle: "Followed By Monroe",
      avatar: "https://i.pravatar.cc/150?u=13",
    },
    {
      id: 4,
      name: "Monroe Parker",
      subtitle: "Suggested For You",
      avatar: "https://i.pravatar.cc/150?u=14",
    },
    {
      id: 5,
      name: "Martin Gray",
      subtitle: "Suggested For You",
      avatar: "https://i.pravatar.cc/150?u=15",
    },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-slate-900 dark:text-slate-100">
          People you might know
        </h3>
        <button className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
          <IoMdRefresh size={18} />
        </button>
      </div>
      <div className="space-y-4">
        {users.map((user) => (
          <div key={user.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {user.name}
                </h4>
                <p className="text-xs text-slate-500">{user.subtitle}</p>
              </div>
            </div>
            <button className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 px-4 py-1.5 rounded-full text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
              Follow
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
