import { profileData } from "../../../data/profileData";
import { IoMdPlay, IoMdPricetags } from "react-icons/io";

const PostsGrid = () => {
  const { posts } = profileData;

  return (
    <div className="grid gap-3 lg:gap-4 lg:grid-cols-4 md:grid-cols-5 sm:grid-cols-3 grid-cols-2">
      {posts.map((post) => (
        <div
          key={post.id}
          className="lg:h-72 h-full aspect-3/4 w-full rounded-xl overflow-hidden shadow-sm cursor-pointer group relative"
        >
          <img
            src={post.image}
            alt="user-post"
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 duration-500 transition-opacity flex items-center justify-center gap-6 text-white font-bold">
            <div className="flex items-center gap-2">
              <IoMdPlay size={20} className="fill-white" /> 12k
            </div>
            <div className="flex items-center gap-2 text-white">
              <IoMdPricetags size={20} className="fill-white" /> 45
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PostsGrid;
