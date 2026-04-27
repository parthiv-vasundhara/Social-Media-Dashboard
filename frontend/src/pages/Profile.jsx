import { useEffect, useRef, useState } from "react";
import {
  IoMdApps,
  IoMdPlay,
  IoMdMore,
  IoIosArrowBack,
  IoIosArrowForward,
  IoMdAddCircle,
} from "react-icons/io";
import { profileData } from "../data/profileData";
import ReelsGrid from "../components/features/profile/ReelsGrid";
import PostsGrid from "../components/features/profile/PostsGrid";
import { MdKeyboardArrowRight } from "react-icons/md";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("posts");
  const { user, highlights } = profileData;
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);
  const scrollRef = useRef(null);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeft(scrollLeft > 0);
      setShowRight(scrollLeft < scrollWidth - clientWidth - 5);
    }
  };

  useEffect(() => {
    const slider = scrollRef.current;
    if (slider) {
      checkScroll();
      slider.addEventListener("scroll", checkScroll);
      window.addEventListener("resize", checkScroll);
      return () => {
        slider.removeEventListener("scroll", checkScroll);
        window.removeEventListener("resize", checkScroll);
      };
    }
  }, []);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12 mb-12">
        <div className="relative">
          <div className="w-16 h-16 md:w-40 md:h-40 rounded-full p-1 bg-linear-to-r to-purple-500 via-red-500 from-pink-500">
            <div className="w-full h-full rounded-full border-4 border-white dark:border-slate-900 overflow-hidden">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              {user.name}
            </h1>
            <div className="flex items-center justify-center md:justify-start gap-2">
              <button className="px-6 py-1.5 bg-slate-100 dark:bg-slate-800 text-pink-600 font-bold rounded-lg text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                Unfollow
              </button>
              <button className="px-6 py-1.5 bg-pink-600 text-white font-bold rounded-lg text-sm hover:bg-pink-700 transition-colors">
                Message
              </button>
              <button className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700">
                <IoMdMore size={20} />
              </button>
            </div>
          </div>

          <p className="text-blue-500 font-medium mb-3">{user.username}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
            {user.bio}
          </p>

          <div className="flex items-center justify-center md:justify-start gap-8 md:gap-12">
            <div className="text-center md:text-left">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                Posts
              </p>
              <p className="text-xl font-bold text-slate-900 dark:text-slate-100">
                {user.stats.posts}
              </p>
            </div>
            <div className="text-center md:text-left">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                Following
              </p>
              <p className="text-xl font-bold text-slate-900 dark:text-slate-100">
                {user.stats.following}
              </p>
            </div>
            <div className="text-center md:text-left">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                Followers
              </p>
              <p className="text-xl font-bold text-slate-900 dark:text-slate-100">
                {user.stats.followers}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-t border-slate-200 dark:border-slate-800 mb-8">
        <div className="flex justify-center gap-12">
          {[
            { id: "posts", label: "Posts", icon: IoMdApps },
            { id: "reels", label: "Reels", icon: IoMdPlay },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-4 border-t-2 transition-all ${
                  isActive
                    ? "border-slate-900 dark:border-white text-slate-900 dark:text-white"
                    : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                }`}
              >
                <Icon size={18} />
                <span className="text-sm font-bold uppercase tracking-wider">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Highlights Section */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Highlights
          </h2>
        </div>
        <div className="relative group">
          <div
            className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth"
            ref={scrollRef}
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <div className="min-w-[140px] md:min-w-[180px] aspect-3/4 rounded-xl snap-start cursor-pointer border-2 border-dashed border-teal-500 flex flex-col items-center justify-center">
              <IoMdAddCircle className="text-4xl" />
              <span className="mt-1 font-semibold">Add New</span>
            </div>
            {highlights.map((highlight) => (
              <div
                key={highlight.id}
                className="min-w-[140px] md:min-w-[180px] aspect-3/4 rounded-xl overflow-hidden shadow-md snap-start cursor-pointer transition-transform hover:scale-[1.02]"
              >
                <img
                  src={highlight.image}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {showLeft && (
            <button
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-10 h-10 bg-white dark:bg-slate-800 rounded-full shadow-lg flex items-center justify-center text-slate-600 dark:text-slate-400"
              onClick={() => scroll("left")}
            >
              <IoIosArrowBack size={24} />
            </button>
          )}
          {showRight && (
            <button
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-10 h-10 bg-white dark:bg-slate-800 rounded-full shadow-lg flex items-center justify-center text-slate-600 dark:text-slate-400"
              onClick={() => scroll("right")}
            >
              <IoIosArrowForward size={24} />
            </button>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="content-section">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 capitalize">
            {activeTab}
          </h2>
          {activeTab === "posts" && (
            <button className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
              Show achieved <MdKeyboardArrowRight size={16} />
            </button>
          )}
        </div>

        {activeTab === "posts" && <PostsGrid />}
        {activeTab === "reels" && <ReelsGrid />}
      </div>
    </div>
  );
};

export default Profile;
