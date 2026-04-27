import avatarDefault from "../../../assets/images/avatar/avatar-3.webp";

const StoriesProfile = ({ seen = false, onClick, avatar }) => {
  return (
    <div
      onClick={onClick}
      className={`p-[3px] rounded-full cursor-pointer transition-all duration-300 ${
        seen
          ? "border-2 border-slate-200 dark:border-slate-700"
          : "bg-linear-to-r to-purple-500 via-red-500 from-pink-500"
      }`}
    >
      <div className="md:w-[72px] md:h-[72px] w-12 h-12 relative border-2 border-white dark:border-slate-950 rounded-full overflow-hidden">
        <img
          src={avatar || avatarDefault}
          alt="Avatar"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default StoriesProfile;
