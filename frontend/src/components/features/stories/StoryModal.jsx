import {
  useState,
  useEffect,
  useCallback,
  useRef,
  useLayoutEffect,
} from "react";
import {
  IoIosArrowBack,
  IoIosArrowForward,
  IoMdMore,
  IoMdClose,
} from "react-icons/io";

const StoryModal = ({
  isOpen,
  stories,
  initialIndex,
  onClose,
  onStorySeen,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef(null);
  const storySeenRef = useRef(new Set());
  const isTransitioningRef = useRef(false);

  // Clean up timer function
  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const goToNext = useCallback(() => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;
    clearTimer();
    setProgress(0);
    setCurrentIndex((prev) => {
      if (prev < stories.length - 1) {
        return prev + 1;
      } else {
        onClose();
        return prev;
      }
    });

    // Allow next transition after a short delay
    setTimeout(() => {
      isTransitioningRef.current = false;
    }, 300);
  }, [stories.length, onClose, clearTimer]);

  // Start timer for current story
  const startTimer = useCallback(() => {
    clearTimer();
    const interval = 50;
    const duration = 5000;
    const increment = (interval / duration) * 100;
    timerRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          goToNext();
          return 0;
        }
        return prev + increment;
      });
    }, interval);
  }, [clearTimer, goToNext]);

  const goToPrev = useCallback(() => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;
    clearTimer();
    setProgress(0);
    setCurrentIndex((prev) => {
      if (prev > 0) {
        return prev - 1;
      }
      return prev;
    });
    setTimeout(() => {
      isTransitioningRef.current = false;
    }, 300);
  }, [clearTimer]);

  // Mark story as seen when index changes
  useEffect(() => {
    if (isOpen && stories[currentIndex] && onStorySeen) {
      const storyId = stories[currentIndex].id;
      if (!storySeenRef.current.has(storyId)) {
        storySeenRef.current.add(storyId);
        onStorySeen(storyId);
      }
    }
  }, [currentIndex, isOpen, stories, onStorySeen]);

  // Start timer when currentIndex changes or modal opens
  useEffect(() => {
    if (isOpen) {
      isTransitioningRef.current = false;
      startTimer();
      return () => clearTimer();
    }
  }, [isOpen, currentIndex, startTimer, clearTimer]);

  // Reset state when modal opens with new initialIndex
  useLayoutEffect(() => {
    if (isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCurrentIndex(initialIndex);
      setProgress(0);
      clearTimer();
      storySeenRef.current.clear();
      isTransitioningRef.current = false;
    }
  }, [isOpen, initialIndex, clearTimer]);

  if (!isOpen) return null;
  const currentStory = stories[currentIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm">
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white hover:text-gray-300 transition-colors z-50"
      >
        <IoMdClose size={32} />
      </button>

      <div className="relative w-full max-w-[450px] aspect-9/16 bg-slate-900 rounded-xl overflow-hidden shadow-2xl">
        <div className="absolute top-3 left-0 right-0 flex gap-1 px-3 z-30">
          {stories.map((_, index) => (
            <div
              key={index}
              className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden"
            >
              <div
                className="h-full bg-white transition-all duration-100 ease-linear"
                style={{
                  width:
                    index === currentIndex
                      ? `${progress}%`
                      : index < currentIndex
                        ? "100%"
                        : "0%",
                }}
              />
            </div>
          ))}
        </div>

        {/* Story Header */}
        <div className="absolute top-8 left-0 right-0 flex items-center justify-between px-4 z-30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
              <img
                src={currentStory.userAvatar}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-white font-bold text-sm shadow-sm">
                {currentStory.userName}
              </p>
              <p className="text-white/70 text-xs shadow-sm">
                {currentStory.time}
              </p>
            </div>
          </div>
          <button className="text-white hover:text-gray-300">
            <IoMdMore size={20} />
          </button>
        </div>

        {/* Story Content */}
        <div className="w-full h-full relative">
          <img
            src={currentStory.storyImage}
            alt="story"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = "fallback-image-url.jpg";
            }}
          />
        </div>

        {/* Navigation Areas (Invisible overlay) */}
        <div className="absolute inset-0 flex z-20">
          <div className="flex-1 cursor-pointer" onClick={goToPrev} />
          <div className="flex-1 cursor-pointer" onClick={goToNext} />
        </div>

        {/* Navigation Buttons (Desktop) */}
        <button
          onClick={goToPrev}
          className={`absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white transition-all z-30 ${
            currentIndex === 0 ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <IoIosArrowBack size={24} />
        </button>
        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white transition-all z-30"
        >
          <IoIosArrowForward size={24} />
        </button>

        {/* Footer / Reply (Optional) */}
        <div className="absolute bottom-6 left-0 right-0 px-4 z-30">
          <input
            type="text"
            placeholder="Send message..."
            className="w-full bg-transparent border border-white/40 rounded-full py-2 px-5 text-white placeholder-white/60 focus:outline-none focus:border-white transition-all"
          />
        </div>
      </div>
    </div>
  );
};

export default StoryModal;
