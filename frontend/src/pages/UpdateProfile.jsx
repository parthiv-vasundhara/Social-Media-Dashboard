import { useState } from "react";
import SettingsLayout from "../components/layouts/SettingsLayout";
import { IoMdCamera } from "react-icons/io";

const UpdateProfile = () => {
  const [formData, setFormData] = useState({
    fullName: "Monroe Parker",
    userName: "monroepak",
    email: "monroe@example.com",
    bio: "I love beauty and emotion. 😍 I'm passionate about photography and learning.",
    website: "https://monroeparker.com",
    gender: "female",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <SettingsLayout>
      <div className="p-6 md:p-8">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-8">
          Edit Profile
        </h2>

        {/* Avatar Upload */}
        <div className="flex items-center gap-6 mb-8">
          <div className="relative group">
            <img
              src="https://i.pravatar.cc/300?u=monroe"
              alt="Avatar"
              className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-2 border-slate-200 dark:border-slate-800"
            />
            <button className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <IoMdCamera size={24} />
            </button>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-1">
              {formData.userName}
            </h4>
            <button className="text-sm font-bold text-blue-500 hover:text-blue-600">
              Change profile photo
            </button>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-6 max-w-2xl">
          <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-2 md:gap-6">
            <label
              className="text-sm font-bold text-slate-900 dark:text-slate-100 md:text-right"
              htmlFor="fullName"
            >
              Full Name
            </label>
            <div className="md:col-span-3">
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-2 md:gap-6">
            <label
              className="text-sm font-bold text-slate-900 dark:text-slate-100 md:text-right"
              htmlFor="userName"
            >
              Username
            </label>
            <div className="md:col-span-3">
              <input
                type="text"
                id="userName"
                name="userName"
                value={formData.userName}
                onChange={handleChange}
                autoComplete="off"
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-2 md:gap-6">
            <label
              className="text-sm font-bold text-slate-900 dark:text-slate-100 md:text-right"
              htmlFor="website"
            >
              Website
            </label>
            <div className="md:col-span-3">
              <input
                type="text"
                id="website"
                name="website"
                value={formData.website}
                onChange={handleChange}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 items-start gap-2 md:gap-6">
            <label
              className="text-sm font-bold text-slate-900 dark:text-slate-100 md:text-right mt-2"
              htmlFor="bio"
            >
              Bio
            </label>
            <div className="md:col-span-3">
              <textarea
                id="bio"
                name="bio"
                rows="3"
                value={formData.bio}
                onChange={handleChange}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
              />
              <p className="text-[10px] text-slate-500 mt-2">
                {formData.bio.length} / 150 characters
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-2 md:gap-6">
            <label
              className="text-sm font-bold text-slate-900 dark:text-slate-100 md:text-right"
              htmlFor="email"
            >
              Email
            </label>
            <div className="md:col-span-3">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                autoComplete="off"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-2 md:gap-6">
            <div className="md:col-start-2 md:col-span-3">
              <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg text-sm transition-colors">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </SettingsLayout>
  );
};

export default UpdateProfile;
