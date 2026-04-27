import { useState } from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../routes/routes";
import AuthLayout from "../components/layouts/AuthLayout";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    userName: "",
    email: "",
    password: "",
    agreeToTerms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <AuthLayout
      title="Create an account"
      subtitle="Join our community today! It takes less than a minute."
    >
      <form className="space-y-4">
        <div className="input-field">
          <label
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
            htmlFor="fullName"
          >
            Full Name
          </label>
          <input
            id="fullName"
            autoComplete="off"
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full bg-slate-50 dark:bg-slate-800 dark:text-white/90 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            placeholder="John Doe"
            required
          />
        </div>

        <div className="input-field">
          <label
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
            htmlFor="userName"
          >
            Username
          </label>
          <input
            id="userName"
            autoComplete="off"
            type="text"
            name="userName"
            value={formData.userName}
            onChange={handleChange}
            className="w-full bg-slate-50 dark:bg-slate-800 dark:text-white/90 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            placeholder="johndoe123"
            required
          />
        </div>

        <div className="input-field">
          <label
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
            htmlFor="email"
          >
            Email address
          </label>
          <input
            id="email"
            autoComplete="off"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-slate-50 dark:bg-slate-800 dark:text-white/90 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            placeholder="john@example.com"
            required
          />
        </div>

        <div className="input-field">
          <label
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
            htmlFor="password"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full bg-slate-50 dark:bg-slate-800 dark:text-white/90 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              {showPassword ? <IoMdEyeOff size={18} /> : <IoMdEye size={18} />}
            </button>
          </div>
        </div>

        <div className="flex items-start gap-3 py-2">
          <input
            type="checkbox"
            id="agreeToTerms"
            name="agreeToTerms"
            checked={formData.agreeToTerms}
            onChange={handleChange}
            className="mt-1 w-4 h-4 rounded border-slate-300 text-blue-500 focus:ring-blue-500"
            required
          />
          <label
            htmlFor="agreeToTerms"
            className="text-xs text-slate-500 dark:text-slate-400 leading-normal"
          >
            By creating an account, you agree to our{" "}
            <Link to="#" className="text-blue-500 font-bold hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link to="#" className="text-blue-500 font-bold hover:underline">
              Privacy Policy
            </Link>
            .
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2.5 rounded-xl text-sm transition-colors shadow-lg shadow-blue-500/20"
        >
          Create account
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link
          to={ROUTES.LOGIN}
          className="font-bold text-blue-500 hover:text-blue-600 transition-colors"
        >
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Register;
