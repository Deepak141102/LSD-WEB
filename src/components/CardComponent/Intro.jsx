import React from "react";

export default function Intro() {
  return (
    <div className="w-full bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Your Powerful Heading
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed w-full md:w-4/5">
            This is your description text area. Add anything you want here. 
            The layout will keep everything fully responsive and clean. 
          </p>
        </div>

        <div className="relative w-full flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1506765515384-028b60a970df?w=800"
            alt="Main"
            className="w-full max-w-md rounded-xl shadow-xl"
          />

          <div
  className="
    absolute bg-black text-yellow-400 hover:text-white font-semibold 
    rounded-full flex items-center justify-center font-serif

    w-24 h-24 text-[25px]
    left-0 top-0 translate-x-0 translate-y-0

    md:w-40 md:h-40 md:text-[50px]
    md:left-[-10px] md:top-1/2 
    md:-translate-y-1/2
  "
>
  Hi!
</div>

        </div>

      </div>
    </div>
  );
}
