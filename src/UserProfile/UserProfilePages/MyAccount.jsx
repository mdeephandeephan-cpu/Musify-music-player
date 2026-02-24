import React, { useContext, useEffect, useState } from "react";
import { MyGarage } from "../../Context/AuthContext";
import { LuUserRoundX } from "react-icons/lu";
import { NavLink } from "react-router-dom";
import { _DB } from "../../Backend/Firebase";
import { doc, onSnapshot } from "firebase/firestore";

const MyAccount = () => {
  let { authuser } = useContext(MyGarage) || "";
  let { uid } = authuser || "";
  let [profile, setProfile] = useState();
  useEffect(() => {
    console.log(profile);

    function fetchData() {
      if (authuser?.uid) {
        let user_profile_collection = doc(_DB, "user_profile", authuser?.uid);
        onSnapshot(user_profile_collection, (userInfo) => {
          if (userInfo.exists()) {
            setProfile(userInfo.data());
          } else {
            console.log("userinfo not found");
            setProfile(null);
          }
        });
      } else {
        console.log("No user found");
      }
    }
    fetchData();
  }, [uid]);
  
  return (
    <section className="w-full flex justify-center items-start">
      <div className="w-full max-w-5xl">
        {/* Header Card */}
        <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden mb-8">
          {/* Gradient Background */}
          <div className="h-32 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"></div>
          
          {/* Profile Section */}
          <div className="relative px-8 pb-8">
            <img
              src={authuser?.photoURL}
              className="absolute -top-16 left-8 w-32 h-32 rounded-full border-4 border-white dark:border-slate-800 shadow-lg object-cover"
              alt="Profile"
            />
            <div className="pt-20">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                {authuser?.displayName}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-lg">
                {authuser?.email}
              </p>
            </div>
          </div>
        </div>

        {/* Profile Information */}
        {profile ? (
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-8">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
              Profile Information
            </h3>
            
            {/* Personal Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <div className="bg-slate-50 dark:bg-slate-700 rounded-xl p-6 border border-slate-200 dark:border-slate-600">
                <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
                  Full Name
                </h4>
                <p className="text-lg font-semibold text-slate-900 dark:text-white">
                  {profile?.firstname} {profile?.lastname}
                </p>
              </div>
              
              <div className="bg-slate-50 dark:bg-slate-700 rounded-xl p-6 border border-slate-200 dark:border-slate-600">
                <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
                  Date of Birth
                </h4>
                <p className="text-lg font-semibold text-slate-900 dark:text-white">
                  {profile?.dob}
                </p>
              </div>
              
              <div className="bg-slate-50 dark:bg-slate-700 rounded-xl p-6 border border-slate-200 dark:border-slate-600">
                <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
                  Age
                </h4>
                <p className="text-lg font-semibold text-slate-900 dark:text-white">
                  {profile?.age}
                </p>
              </div>
            </div>

            {/* Additional Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <div className="bg-slate-50 dark:bg-slate-700 rounded-xl p-6 border border-slate-200 dark:border-slate-600">
                <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
                  Gender
                </h4>
                <p className="text-lg font-semibold text-slate-900 dark:text-white">
                  {profile?.gender}
                </p>
              </div>
              
              <div className="bg-slate-50 dark:bg-slate-700 rounded-xl p-6 border border-slate-200 dark:border-slate-600">
                <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
                  Language
                </h4>
                <p className="text-lg font-semibold text-slate-900 dark:text-white">
                  {profile?.language}
                </p>
              </div>
              
              <div className="bg-slate-50 dark:bg-slate-700 rounded-xl p-6 border border-slate-200 dark:border-slate-600 md:col-span-2 lg:col-span-1">
                <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
                  Address
                </h4>
                <p className="text-lg font-semibold text-slate-900 dark:text-white break-words">
                  {profile?.address}
                </p>
              </div>
            </div>

            {/* Location Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-slate-50 dark:bg-slate-700 rounded-xl p-6 border border-slate-200 dark:border-slate-600">
                <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
                  Country
                </h4>
                <p className="text-lg font-semibold text-slate-900 dark:text-white">
                  {profile?.country}
                </p>
              </div>
              
              <div className="bg-slate-50 dark:bg-slate-700 rounded-xl p-6 border border-slate-200 dark:border-slate-600">
                <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
                  State
                </h4>
                <p className="text-lg font-semibold text-slate-900 dark:text-white">
                  {profile?.state}
                </p>
              </div>
              
              <div className="bg-slate-50 dark:bg-slate-700 rounded-xl p-6 border border-slate-200 dark:border-slate-600">
                <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
                  City
                </h4>
                <p className="text-lg font-semibold text-slate-900 dark:text-white">
                  {profile?.city}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-12 text-center">
            <div className="max-w-md mx-auto">
              <LuUserRoundX className="mx-auto text-8xl text-red-500 mb-6" />
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Profile Incomplete
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mb-8">
                Your profile information hasn't been updated yet. Complete your profile to get the most out of your account.
              </p>
              <NavLink to={"/ProfileContainer/AddProfile"}>
                <button className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl">
                  Update Profile
                </button>
              </NavLink>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default MyAccount;