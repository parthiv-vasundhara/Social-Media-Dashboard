import { Search } from "lucide-react";

const SearchSidebar = ({ isOpen }) => {
  const recentSearches = [
    {
      id: 1,
      name: "Johnson smith",
      subtitle: "Suggested For You",
      avatar: "https://i.pravatar.cc/150?u=11",
      type: "user",
    },
    {
      id: 2,
      name: "James Lewis",
      subtitle: "Followed By Johnson",
      avatar: "https://i.pravatar.cc/150?u=12",
      type: "user",
      hasFollow: true,
    },
    {
      id: 3,
      name: "artificial intelligence",
      subtitle: "13,352K post",
      type: "hashtag",
    },
    {
      id: 4,
      name: "Monroe Parker",
      subtitle: "Parker . following",
      avatar: "https://i.pravatar.cc/150?u=1",
      type: "user",
    },
    {
      id: 5,
      name: "Johnson smith",
      subtitle: "Suggested For You",
      avatar: "https://i.pravatar.cc/150?u=13",
      type: "user",
    },
    {
      id: 6,
      name: "James Lewis",
      subtitle: "Followed By Johnson",
      avatar: "https://i.pravatar.cc/150?u=14",
      type: "user",
      hasFollow: true,
    },
    { id: 7, name: "Ui Designers", subtitle: "9,362K post", type: "hashtag" },
    {
      id: 8,
      name: "Affiliate marketing",
      subtitle: "4,248K post",
      type: "hashtag",
    },
  ];

  return (
    <div
      className={`fixed inset-y-0 left-[72px] w-[350px] bg-white dark:bg-slate-900 shadow-2xl z-45 transition-transform duration-300 ease-in-out border-l border-slate-100 dark:border-slate-800 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-6 pb-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              Search
            </h2>
          </div>

          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search"
              className="w-full bg-slate-100 dark:bg-slate-800 rounded-lg py-2.5 pl-10 pr-4 text-slate-900 dark:text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar">
          <div className="px-6 py-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
            <h3 className="font-bold text-slate-900 dark:text-slate-100">
              Recent
            </h3>
            <button className="text-blue-500 text-sm font-bold hover:text-blue-600">
              Clear all
            </button>
          </div>

          <div className="mt-2">
            {recentSearches.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between px-6 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3">
                  {item.type === "user" ? (
                    <img
                      src={item.avatar}
                      alt=""
                      className="w-11 h-11 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 border border-slate-200 dark:border-slate-700">
                      <span className="text-lg font-bold">#</span>
                    </div>
                  )}
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-tight">
                      {item.name}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
                {item.hasFollow && (
                  <button className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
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

export default SearchSidebar;
