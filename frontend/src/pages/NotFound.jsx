import { Link } from "react-router-dom";
import { IoMdHome, IoMdArrowBack } from "react-icons/io";
import { ROUTES } from "../routes/routes";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center bg-white dark:bg-slate-950">
      <h1 className="text-[120px] md:text-[180px] font-black leading-none bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
        404
      </h1>
      <h2 className="text-2xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mt-4">
        Oops! Page not found
      </h2>
      <p className="max-w-md text-slate-500 dark:text-slate-400 mt-4 mb-10 text-base md:text-lg">
        The page you are looking for might have been removed, had its name
        changed, or is temporarily unavailable.
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <Link
          to={ROUTES.HOME}
          className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-blue-500/25 hover:scale-105 active:scale-95"
        >
          <IoMdHome size={20} />
          Go back home
        </Link>
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 px-6 py-3 rounded-xl font-semibold transition-all hover:bg-slate-200 dark:hover:bg-slate-700 hover:scale-105 active:scale-95"
        >
          <IoMdArrowBack size={20} />
          Previous page
        </button>
      </div>
      <div className="absolute inset-0 -z-10 flex justify-center items-center">
        <div className="w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default NotFound;
