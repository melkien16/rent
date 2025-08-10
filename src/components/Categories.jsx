import React from "react";
import { Camera, Wrench, Projector, Car, Laptop, Hammer } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const Categories = () => {
  const navigate = useNavigate();
  const categories = [
    {
      icon: Camera,
      name: "Cameras & Video",
      count: "1,200+",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Wrench,
      name: "Construction Tools",
      count: "2,800+",
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: Projector,
      name: "Electronics",
      count: "900+",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Car,
      name: "Automotive",
      count: "650+",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: Laptop,
      name: "Computers",
      count: "480+",
      gradient: "from-indigo-500 to-purple-500",
    },
    {
      icon: Hammer,
      name: "Home & Garden",
      count: "1,100+",
      gradient: "from-yellow-500 to-orange-500",
    },
  ];

  return (
    <section id="categories" className="py-12 sm:py-16 lg:py-20 bg-gray-900">
      <div className="w-full max-w-[95%] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4">
            Popular <span className="text-emerald-400">Categories</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto px-2 sm:px-4">
            Explore our wide range of professional tools and equipment
          </p>
        </div>

        {/* Categories Grid - Mobile optimized */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 p-4 sm:p-6 lg:p-8 hover:bg-white/10 transition-all duration-300 cursor-pointer hover:scale-105 min-h-[140px] sm:min-h-[160px] lg:min-h-[180px]"
              onClick={() =>
                navigate(
                  `/browse-items?category=${encodeURIComponent(category.name)}`
                )
              }
            >
              {/* Background Gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}
              ></div>

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-between">
                {/* Icon */}
                <div
                  className={`w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center mb-3 sm:mb-4 lg:mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <category.icon className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-white" />
                </div>

                {/* Text */}
                <div className="flex-1">
                  <h3 className="text-base sm:text-lg lg:text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors leading-tight">
                    {category.name}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4">
                    {category.count} items available
                  </p>
                </div>

                {/* Arrow */}
                <div className="flex items-center text-emerald-400 font-medium group-hover:translate-x-2 transition-transform text-xs sm:text-sm lg:text-base">
                  <span>Explore</span>
                  <svg
                    className="w-3 h-3 sm:w-4 sm:h-4 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
