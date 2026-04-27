import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "../routes/routes";
import AuthLayout from "../components/layouts/AuthLayout";
import { IoMdEye, IoMdEyeOff, IoMdArrowBack, IoMdLock } from "react-icons/io";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate reset and redirect
    navigate(ROUTES.LOGIN);
  };

  return (
    <AuthLayout
      title="Set new password"
      subtitle="Your new password must be different from previous passwords."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="input-field"    >
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5" htmlFor="password">
            New Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full bg-slate-50 dark:bg-slate-800 dark:text-white/90 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 pl-11 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              placeholder="••••••••"
              required
            />
            <IoMdLock
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              {showPassword ? <IoMdEye size={18} /> : <IoMdEyeOff size={18} />}
            </button>
          </div>
        </div>
        <div className="input-field"    >
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5" htmlFor="confirmPassword">
            Confirm Password
          </label>
          <div className="relative">
            <input
              id="confirmPassword"
              autoComplete="off"
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full bg-slate-50 dark:bg-slate-800 dark:text-white/90 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 pl-11 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              placeholder="••••••••"
              required
            />
            <IoMdLock
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2.5 rounded-xl text-sm transition-colors shadow-lg shadow-blue-500/20"
        >
          Reset password
        </button>

        <Link
          to={ROUTES.LOGIN}
          className="flex items-center justify-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
        >
          <IoMdArrowBack size={16} />
          Back to login
        </Link>
      </form>
    </AuthLayout>
  );
};

export default ResetPassword;
