import React from "react";

export default function Card({ image, date, title, description }) {
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
  });

  return (
    <div className="w-full max-w-sm bg-white p-0 mx-auto mb-4">

      <div className="w-full h-48 sm:h-56 md:h-64 bg-gray-50 flex items-center justify-center">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-2 pt-4">
        <p className="text-xs sm:text-sm tracking-wide uppercase text-gray-500 mb-2">
          {formattedDate}
        </p>

        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 leading-snug">
          {title}
        </h2>

        <p className="text-gray-600 mt-3 text-sm sm:text-base leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
