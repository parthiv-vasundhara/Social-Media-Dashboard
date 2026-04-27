import { useState } from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../routes/routes";
import AuthLayout from "../components/layouts/AuthLayout";
import {
  IoMdArrowBack,
  IoMdCheckmark,
  IoMdMail,
} from "react-icons/io";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <AuthLayout
        title="Check your email"
        subtitle={`We've sent a password reset link to ${email}`}
      >
        <div className="text-center py-4">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-blue-500">
              <IoMdCheckmark size={32} />
            </div>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">
            Didn't receive the email? Check your spam folder or try another
            email address.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2.5 rounded-xl text-sm transition-colors mb-4"
          >
            Resend email
          </button>
          <Link
            to={ROUTES.LOGIN}
            className="flex items-center justify-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
          >
            <IoMdArrowBack size={16} />
            Back to login
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Forgot password?"
      subtitle="No worries, we'll send you reset instructions."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5" htmlFor="email"    >
            Email address
          </label>
          <div className="relative">
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 dark:text-white/90 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 pl-11 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              placeholder="Enter your email"
              required
              autoComplete="off"
            />
            <IoMdMail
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

export default ForgotPassword;
