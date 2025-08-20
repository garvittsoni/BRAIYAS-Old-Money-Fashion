import React from "react";

const Bloges = () => {
  return (
    <>
      <section className="text-gray-800 bg-white body-font">
        <div className="container px-5 py-24 mx-auto flex flex-wrap">
          {/* Left Content */}
          <div className="flex flex-wrap -mx-4 mt-auto mb-auto lg:w-1/2 sm:w-2/3 content-start sm:pr-10">
            <div className="w-full sm:p-4 px-4 mb-6">
              <h1 className="title-font font-medium text-xl mb-2 text-black">
                Moon hashtag pop-up try-hard offal truffaut
              </h1>
              <p className="leading-relaxed text-gray-600">
                Pour-over craft beer pug drinking vinegar live-edge gastropub,
                keytar neutra sustainable fingerstache kickstarter.
              </p>
            </div>

            <div className="p-4 sm:w-1/2 lg:w-1/4 w-1/2">
              <h2 className="title-font font-medium text-3xl text-black">2.7K</h2>
              <p className="leading-relaxed">Users</p>
            </div>
            <div className="p-4 sm:w-1/2 lg:w-1/4 w-1/2">
              <h2 className="title-font font-medium text-3xl text-black">1.8K</h2>
              <p className="leading-relaxed">Subscribes</p>
            </div>
            <div className="p-4 sm:w-1/2 lg:w-1/4 w-1/2">
              <h2 className="title-font font-medium text-3xl text-black">35</h2>
              <p className="leading-relaxed">Downloads</p>
            </div>
            <div className="p-4 sm:w-1/2 lg:w-1/4 w-1/2">
              <h2 className="title-font font-medium text-3xl text-black">4</h2>
              <p className="leading-relaxed">Products</p>
            </div>
          </div>

          {/* Right Image (Smaller Size) */}
          <div className="lg:w-1/2 sm:w-1/3 w-full mt-6 sm:mt-0 flex justify-center">
            <div className="relative group max-w-sm">
              {/* Background shape */}
              <div className="absolute inset-0 bg-gradient-to-tr from-yellow-100 via-pink-100 to-green-100 rounded-3xl transform -rotate-6 scale-105 shadow-lg"></div>

              {/* Image */}
              <img
                className="relative rounded-2xl shadow-xl transform group-hover:scale-105 transition duration-500 max-w-xs"
                src="/images/The_Club_Code_2.webp"
                alt="Gift Box"
              />

              {/* Floating Glass Card */}
              <div className="absolute bottom-4 right-4 bg-white/70 backdrop-blur-md rounded-xl px-4 py-3 shadow-lg">
                <h2 className="text-lg font-bold text-gray-900">BARAIYAS</h2>
                <p className="text-gray-700 text-sm">
                  Club Code: <span className="font-semibold">457896</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Bloges;
