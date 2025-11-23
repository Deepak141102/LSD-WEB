import React from "react";
import { FaRegEye } from "react-icons/fa";

export default function SideCard({
  mainImage,
  userImage,
  username,
  date,
  heading,
  description,
  views
}) {
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
  });

  const maxLength = 300;
  const truncatedDescription =
    description.length > maxLength
      ? description.slice(0, maxLength) + "..."
      : description;

  return (
    <div className="w-full h-full bg-white flex flex-col md:flex-row gap-6 p-4">

      <div className="w-full md:w-1/3 flex items-center justify-center overflow-hidden">
        <img 
          src={mainImage} 
          alt="Main" 
          className="w-full h-full object-cover" 
        />
      </div>

      <div className="w-full md:w-2/3 flex flex-col">

        <div className="flex items-center gap-3">
          <img
            src={userImage}
            alt={username}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <p className="text-base font-semibold text-gray-900">{username}</p>
            <p className="text-sm text-gray-500">{formattedDate}</p>
          </div>
        </div>

        <h2 className="text-xl font-semibold text-gray-900 mt-4">
          {heading}
        </h2>

        <p className="text-gray-600 mt-2 leading-relaxed w-full md:w-11/12">
          {truncatedDescription}
        </p>

        {/* Push HR to bottom */}
        <div className="flex-grow"></div>
        <hr className="my-4" />

        <div className="flex items-center gap-2 text-gray-700">
          <FaRegEye className="text-lg" />
          <span className="text-sm">{views} views</span>
        </div>

      </div>
    </div>
  );
}
