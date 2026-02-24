import { updateProfile } from "firebase/auth";
import React, { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import { MyGarage } from "../../Context/AuthContext";
import toast from "react-hot-toast";

const UploadPhoto = () => {
  let { authuser } = useContext(MyGarage);
  let [photo, setPhoto] = useState("");
  let [photopreview, setPhotoPreview] = useState("");
  let [isUploading, setIsUploading] = useState(false);

  function handleChangeFile(e) {
    let file = e.target.files[0];
    if (file) {
      setPhoto(file);
      console.log(file);

      let data = URL.createObjectURL(file);
      setPhotoPreview(data);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    
    if (!photo) {
      toast.error("Please select a photo first");
      return;
    }

    setIsUploading(true);

    try {
      let data = new FormData();
      data.append("file", photo);
      data.append("upload_preset", "music_musify");
      data.append("cloud_name", "delan2mjl");
      
      let res = await fetch(
        "https://api.cloudinary.com/v1_1/delan2mjl/image/upload",
        {
          method: "POST",
          body: data,
        }
      );

      let result = await res.json();
      let imageUrl = result.url;

      await updateProfile(authuser, {
        photoURL: imageUrl,
      });
      
      toast.success("Profile Photo Updated Successfully");
    } catch (error) {
      console.error("Upload failed:", error);
      toast.error("Failed to update profile photo");
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex justify-center items-center py-8 px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-4">
            Upload Profile Photo
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-lg">
            Choose a photo to personalize your profile
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Photo Preview Section */}
              <div className="text-center">
                <div className="relative inline-block">
                  {photopreview ? (
                    <div className="relative group">
                      <img
                        src={photopreview}
                        alt="Preview"
                        className="w-48 h-48 rounded-full object-cover border-4 border-purple-200 dark:border-purple-600 shadow-2xl transition-all duration-300 group-hover:border-purple-400 dark:group-hover:border-purple-400"
                      />
                      <div className="absolute inset-0 rounded-full bg-gradient-to-t from-purple-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white dark:border-slate-800 flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  ) : (
                    <div className="w-48 h-48 rounded-full bg-slate-100 dark:bg-slate-700 border-4 border-dashed border-slate-300 dark:border-slate-600 flex items-center justify-center mx-auto">
                      <div className="text-center">
                        <svg className="w-16 h-16 text-slate-400 dark:text-slate-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                          No photo selected
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* File Upload Section */}
              <div className="space-y-4">
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 text-center">
                  Choose Your Profile Photo
                </label>
                
                <div className="relative">
                  <input
                    type="file"
                    id="photo"
                    accept="image/*"
                    onChange={handleChangeFile}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    name="photo"
                  />
                  <div className="bg-slate-50 dark:bg-slate-700 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-8 text-center hover:border-purple-400 dark:hover:border-purple-400 hover:bg-slate-100 dark:hover:bg-slate-600 transition-all duration-200">
                    <div className="space-y-4">
                      <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-xl flex items-center justify-center mx-auto">
                        <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-slate-700 dark:text-slate-300 font-medium">
                          {photo ? photo.name : "Click to upload or drag and drop"}
                        </p>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">
                          PNG, JPG, GIF up to 10MB
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <button
                  type="submit"
                  disabled={!photo || isUploading}
                  className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 hover:from-purple-700 hover:via-pink-700 hover:to-blue-700 disabled:from-slate-400 disabled:to-slate-500 disabled:cursor-not-allowed text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-purple-500 focus:ring-opacity-50"
                >
                  {isUploading ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Uploading...</span>
                    </div>
                  ) : (
                    "Upload Photo"
                  )}
                </button>

                <div className="text-center">
                  <NavLink
                    to={"/Login"}
                    className="inline-flex items-center text-slate-600 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors duration-200"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Login
                  </NavLink>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Info Card */}
        <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-blue-800 dark:text-blue-200 mb-1">
                Photo Guidelines
              </h3>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                For best results, use a square image with your face clearly visible. 
                The photo will be automatically cropped to a circle.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UploadPhoto;