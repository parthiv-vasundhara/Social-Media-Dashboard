import { useState, useRef, useEffect } from "react";
import {
  IoMdVolumeHigh,
  IoMdVolumeOff,
  IoMdSettings,
  IoMdPlay,
  IoMdExpand,
  IoMdShare,
  IoMdThumbsUp,
  IoMdThumbsDown,
  IoMdText,
  IoMdMore,
  IoMdRefresh,
} from "react-icons/io";
import { IoMdClose } from "react-icons/io";

const ReelItem = ({ reel }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef(null);

  const togglePlay = () => {
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    const progress =
      (videoRef.current.currentTime / videoRef.current.duration) * 100;
    setProgress(progress);
  };

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 0.7,
    };
    let observerRefValue = null;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          videoRef.current.play();
          setIsPlaying(true);
        } else {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      });
    }, options);

    if (videoRef.current) {
      observer.observe(videoRef.current);
      observerRefValue = videoRef.current;
    }

    return () => {
      if (observerRefValue) {
        observer.unobserve(observerRefValue);
      }
    };
  }, []);

  return (
    <div className="relative h-screen w-full flex items-center justify-center bg-black snap-start">
      <div className="relative h-[95vh] aspect-9/16 bg-slate-900 rounded-xl overflow-hidden shadow-2xl group">
        {/* Video Player */}
        <video
          ref={videoRef}
          src={reel.videoUrl}
          className="w-full h-full object-cover cursor-pointer"
          loop
          muted={isMuted}
          onTimeUpdate={handleTimeUpdate}
          onClick={togglePlay}
        />

        {/* Top Controls */}
        <div className="absolute top-4 right-4 flex items-center gap-4 text-white z-10 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => setIsMuted(!isMuted)}>
            {isMuted ? (
              <IoMdVolumeOff size={20} />
            ) : (
              <IoMdVolumeHigh size={20} />
            )}
          </button>
          <IoMdClose size={20} className="cursor-pointer" />
          <IoMdSettings size={20} className="cursor-pointer" />
        </div>

        {/* User Info & Caption (Bottom Left) */}
        <div className="absolute bottom-16 left-4 right-12 text-white z-10">
          <div className="flex items-center gap-3 mb-2">
            <img
              src={reel.user.avatar}
              alt={reel.user.name}
              className="w-9 h-9 rounded-full border border-white/20"
            />
            <div className="flex flex-col">
              <span className="text-sm font-bold leading-tight">
                {reel.caption}
              </span>
              <span className="text-[11px] text-white/70">
                {reel.user.name}
              </span>
            </div>
          </div>
        </div>

        {/* Play/Pause Overlay */}
        {!isPlaying && (
          <div
            className="absolute inset-0 flex items-center justify-center bg-black/20 cursor-pointer"
            onClick={togglePlay}
          >
            <IoMdPlay size={48} className="text-white fill-white" />
          </div>
        )}

        {/* Bottom Controls */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 z-10">
          <div className="flex-1 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-white text-[10px] font-medium">
              <span>0:01 / 0:54</span>
            </div>
            {/* Progress Bar */}
            <div className="h-1 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-red-500 transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <button className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
            <IoMdExpand size={18} />
          </button>
          <button className="text-white/80 hover:text-white transition-colors">
            <IoMdRefresh size={18} />
          </button>
        </div>
      </div>

      {/* Side Action Buttons */}
      <div className="absolute right-4 md:right-56 bottom-20 flex flex-col gap-5 items-center">
        <div className="flex flex-col items-center gap-1">
          <button className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all backdrop-blur-md">
            <IoMdThumbsUp
              size={24}
              className={reel.isLiked ? "fill-white" : ""}
            />
          </button>
          <span className="text-white text-[11px] font-bold">{reel.likes}</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <button className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all backdrop-blur-md">
            <IoMdThumbsDown size={24} />
          </button>
          <span className="text-white text-[11px] font-bold">Dislike</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <button className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all backdrop-blur-md">
            <IoMdText size={24} />
          </button>
          <span className="text-white text-[11px] font-bold">
            {reel.comments}
          </span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <button className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all backdrop-blur-md">
            <IoMdShare size={24} />
          </button>
          <span className="text-white text-[11px] font-bold">Share</span>
        </div>

        <button className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all backdrop-blur-md">
          <IoMdMore size={24} />
        </button>

        <img
          src={reel.user.avatar}
          alt="user"
          className="w-10 h-10 rounded-lg border-2 border-white object-cover shadow-lg"
        />
      </div>
    </div>
  );
};

export default ReelItem;
