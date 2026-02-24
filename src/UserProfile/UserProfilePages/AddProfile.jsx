import React, { useContext, useState } from "react";
import { MyGarage } from "../../Context/AuthContext";
import { _DB } from "../../Backend/Firebase";
import { doc, setDoc } from "firebase/firestore";

const AddProfile = () => {
  let { authuser } = useContext(MyGarage);

  if (!authuser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-8">
          <p className="text-red-500 text-xl font-semibold">User not authenticated</p>
        </div>
      </div>
    );
  }

  let { uid, email, photoURL, displayName } = authuser;

  let [data, setData] = useState({
    firstname: "",
    lastname: "",
    dob: "",
    age: "",
    gender: "",
    address: "",
    language: "",
    country: "",
    state: "",
    city: "",
    role: "user",
  });

  let {
    firstname,
    lastname,
    dob,
    age,
    gender,
    address,
    language,
    country,
    state,
    city,
    role,
  } = data;

  function handleChange(event) {
    setData({ ...data, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!uid) {
      console.error("Error: UID is undefined");
      return;
    }

    try {
      let userProfileRef = doc(_DB, "user_profile", uid);
      await setDoc(userProfileRef, {
        email,
        photoURL,
        displayName,
        uid,
        role,
        ...data,
      });
      console.log("Profile successfully updated!");
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Error updating profile:", err);
      alert("Failed to update profile. Please try again.");
    }
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex justify-center items-center py-8 px-4">
      <div className="w-full max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-4">
            Update Your Profile
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-lg">
            Complete your profile information to get started
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="p-8 md:p-12">
            <form className="space-y-8" onSubmit={handleSubmit}>
              {/* Personal Information Section */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center">
                  <div className="w-1 h-8 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full mr-4"></div>
                  Personal Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="firstname" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstname"
                      placeholder="Enter your first name"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                      onChange={handleChange}
                      value={data.firstname}
                      name="firstname"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="lastname" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastname"
                      placeholder="Enter your last name"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                      onChange={handleChange}
                      value={data.lastname}
                      name="lastname"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="dob" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      id="dob"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                      onChange={handleChange}
                      value={data.dob}
                      name="dob"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="age" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Age
                    </label>
                    <input
                      type="number"
                      id="age"
                      placeholder="Enter your age"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                      onChange={handleChange}
                      value={data.age}
                      name="age"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Gender
                    </label>
                    <div className="flex flex-wrap gap-4">
                      {["Male", "Female", "Others"].map((genderOption) => (
                        <label key={genderOption} className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="radio"
                            name="gender"
                            value={genderOption}
                            checked={data.gender === genderOption}
                            onChange={handleChange}
                            className="w-4 h-4 text-purple-600 bg-slate-50 dark:bg-slate-700 border-slate-300 dark:border-slate-600 focus:ring-purple-500 focus:ring-2"
                          />
                          <span className="text-slate-700 dark:text-slate-300 font-medium">{genderOption}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="lang" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Language
                    </label>
                    <input
                      type="text"
                      id="lang"
                      placeholder="Enter your language"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                      onChange={handleChange}
                      value={data.language}
                      name="language"
                    />
                  </div>
                </div>
              </div>

              {/* Address Section */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center">
                  <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full mr-4"></div>
                  Address Information
                </h2>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label htmlFor="address" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Full Address
                    </label>
                    <textarea
                      id="address"
                      rows="3"
                      placeholder="Enter your complete address"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 resize-none"
                      onChange={handleChange}
                      value={data.address}
                      name="address"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="country" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                        Country
                      </label>
                      <input
                        type="text"
                        id="country"
                        placeholder="Enter your country"
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                        onChange={handleChange}
                        value={data.country}
                        name="country"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="state" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                        State
                      </label>
                      <input
                        type="text"
                        id="state"
                        placeholder="Enter your state"
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                        onChange={handleChange}
                        value={data.state}
                        name="state"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="city" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                        City
                      </label>
                      <input
                        type="text"
                        id="city"
                        placeholder="Enter your city"
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                        onChange={handleChange}
                        value={data.city}
                        name="city"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-6">
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 hover:from-purple-700 hover:via-pink-700 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-purple-500 focus:ring-opacity-50"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AddProfile;