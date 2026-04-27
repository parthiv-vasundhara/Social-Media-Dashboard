import { useLocation } from "react-router-dom";
import { ROUTES } from "../../routes/routes";
import Sidebar from "../common/Sidebar";

const MainLayout = ({ children }) => {
  const { pathname } = useLocation();
  const isFullPage =
    pathname === ROUTES.MESSAGES ||
    pathname === ROUTES.REELS ||
    pathname.startsWith("/settings");

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Sidebar />
      <main
        className={`flex-1 ml-20 xl:ml-64 ${isFullPage ? "p-0" : "p-4 lg:p-8"} transition-all overflow-y-auto`}
      >
        {children}
      </main>
    </div>
  );
};

export default MainLayout;
