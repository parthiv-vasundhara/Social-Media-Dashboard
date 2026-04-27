import { IoMdPlay } from "react-icons/io";
import { profileData } from "../../../data/profileData";

const ReelsGrid = () => {
  const { reels } = profileData;
  return (
    <div className="grid gap-3 lg:gap-4 lg:grid-cols-4 md:grid-cols-5 sm:grid-cols-3 grid-cols-2 group cursor-pointer">
      {reels.map((reel) => (
        <div
          key={reel.id}
          className="relative w-full lg:h-72 aspect-2.5/4 overflow-hidden rounded-lg shrink-0"
        >
          <img
            src={reel.thumbnail}
            alt="reel"
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 duration-500 transition-opacity flex flex-col justify-end p-4 text-white">
            <div className="flex items-center gap-2 font-bold">
              <IoMdPlay size={16} className="fill-white" />
              <span>{reel.views}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReelsGrid;
