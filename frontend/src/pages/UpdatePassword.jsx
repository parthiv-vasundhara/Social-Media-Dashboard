import { useState } from "react";
import SettingsLayout from "../components/layouts/SettingsLayout";

const UpdatePassword = () => {
  const [passwords, setPasswords] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPasswords((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <SettingsLayout>
      <div className="p-6 md:p-8">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-8">
          Security & Password
        </h2>

        <div className="space-y-6 max-w-2xl">
          <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-2 md:gap-6">
            <label
              className="text-sm font-bold text-slate-900 dark:text-slate-100 md:text-right"
              htmlFor="oldPassword"
            >
              Old Password
            </label>
            <div className="md:col-span-3">
              <input
                type="password"
                id="oldPassword"
                name="oldPassword"
                value={passwords.oldPassword}
                onChange={handleChange}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                placeholder="Enter current password"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-2 md:gap-6">
            <label
              className="text-sm font-bold text-slate-900 dark:text-slate-100 md:text-right"
              htmlFor="newPassword"
            >
              New Password
            </label>
            <div className="md:col-span-3">
              <input
                type="password"
                id="newPassword"
                name="newPassword"
                value={passwords.newPassword}
                onChange={handleChange}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                placeholder="Enter new password"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-2 md:gap-6">
            <label
              className="text-sm font-bold text-slate-900 dark:text-slate-100 md:text-right"
              htmlFor="confirmPassword"
            >
              Confirm New Password
            </label>
            <div className="md:col-span-3">
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={passwords.confirmPassword}
                onChange={handleChange}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                placeholder="Confirm new password"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-2 md:gap-6 pt-4">
            <div className="md:col-start-2 md:col-span-3">
              <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg text-sm transition-colors w-full md:w-auto">
                Update Password
              </button>
            </div>
          </div>

          <div className="md:col-start-2 md:col-span-3 pt-6 border-t border-slate-100 dark:border-slate-800">
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2">
              Forgot Password?
            </h4>
            <p className="text-sm text-slate-500 mb-4">
              If you've forgotten your password, you can reset it by clicking
              the button below.
            </p>
            <button className="text-blue-500 font-bold text-sm hover:text-blue-600">
              Reset via Email
            </button>
          </div>
        </div>
      </div>
    </SettingsLayout>
  );
};

export default UpdatePassword;
