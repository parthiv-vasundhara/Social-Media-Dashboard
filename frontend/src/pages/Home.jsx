import { FaCamera, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useRef, useState, useEffect } from "react";
import StoriesProfile from "../components/features/stories/StoriesProfile";
import StoryModal from "../components/features/stories/StoryModal";
import PostCard from "../components/ui/PostCard";
import { Suggestions } from "../components/features/sidebar/HomeSidebar";
import { storiesData } from "../data/stories";
import { postsData } from "../data/posts";

const Home = () => {
  const scrollRef = useRef(null);
  const [stories, setStories] = useState(storiesData);
  const [posts] = useState(postsData);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStoryIndex, setSelectedStoryIndex] = useState(0);

  const handleStoryClick = (index) => {
    setSelectedStoryIndex(index);
    setIsModalOpen(true);
  };

  const handleStorySeen = (id) => {
    setStories((prevStories) =>
      prevStories.map((story) =>
        story.id === id ? { ...story, seen: true } : story,
      ),
    );
  };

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
    <>
      {/* <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">*/}
      {/* <Sidebar /> */}
      {/* <main className="flex-1 ml-20 xl:ml-64 p-4 lg:p-8 transition-all"> */}
      <div className="max-w-5xl mx-auto">
        {/* Stories */}
        <section className="stories-section mb-8">
          <h2 className="font-bold text-2xl text-black dark:text-white mb-5">
            Stories
          </h2>
          <div className="stories-slider relative group">
            <ul
              ref={scrollRef}
              className="flex overflow-x-auto gap-2.5 no-scrollbar scroll-smooth"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              <li className="shrink-0 flex items-center justify-center">
                <div className="md:w-[78px] md:h-[78px] w-14 h-14 rounded-full relative border-2 border-dashed grid place-items-center bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <FaCamera className="w-6 h-6 text-slate-500" />
                </div>
              </li>
              {stories.map((story, index) => (
                <li key={story.id} className="shrink-0">
                  <StoriesProfile
                    seen={story.seen}
                    avatar={story.userAvatar}
                    onClick={() => handleStoryClick(index)}
                  />
                </li>
              ))}
            </ul>

            {showLeft && (
              <button
                onClick={() => scroll("left")}
                className="absolute -translate-y-1/2 bg-white shadow-md rounded-full top-1/2 -left-4 w-8 h-8 flex items-center justify-center dark:bg-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 transition-all z-10"
              >
                <FaChevronLeft size={20} />
              </button>
            )}

            {showRight && (
              <button
                onClick={() => scroll("right")}
                className="absolute -translate-y-1/2 bg-white shadow-md rounded-full top-1/2 -right-4 w-8 h-8 flex items-center justify-center dark:bg-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 transition-all z-10"
              >
                <FaChevronRight size={20} />
              </button>
            )}
          </div>
        </section>

        {/* Feed */}
        <section className="feed-section space-y-6 md:mt-12 flex max-lg:flex-col xl:gap-10 md:gap-3">
          <div className="posts-list">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          <div className="hidden lg:block w-80 shrink-0">
            <div className="sticky top-8">
              <Suggestions />
            </div>
          </div>
        </section>
      </div>
      {/* </main> */}

      {/* Story View Modal */}
      <StoryModal
        isOpen={isModalOpen}
        stories={stories}
        initialIndex={selectedStoryIndex}
        onClose={() => setIsModalOpen(false)}
        onStorySeen={handleStorySeen}
      />
      {/*  </div>*/}
    </>
  );
};

export default Home;
