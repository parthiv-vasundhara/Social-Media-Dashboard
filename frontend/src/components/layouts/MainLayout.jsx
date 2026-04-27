import Sidebar from "../ui/Sidebar";

const MainLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Sidebar />
      <main className="flex-1 ml-20 xl:ml-64 p-4 lg:p-8 transition-all">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;
