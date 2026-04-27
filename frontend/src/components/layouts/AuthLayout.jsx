import logo from "../../assets/images/common/logo.svg";

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4 py-12">
      <div className="max-w-[400px] w-full">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <img src={logo} alt="VibeSnap" className="h-10" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
            {title}
          </h1>
          <p className="text-slate-500 dark:text-slate-400">{subtitle}</p>
        </div>

        {/* Auth Card */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 md:p-8">
          {children}
        </div>

        {/* Footer info can go here */}
      </div>
    </div>
  );
};

export default AuthLayout;
