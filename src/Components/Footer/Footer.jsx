import React from "react";
import logo from "../../assets/logo.png";

export default function Footer() {
  // Scroll to top when clicking Recipe
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return<>
    <footer className="w-full bg-white border-t mt-10">

      <div className="w-full flex items-center justify-between px-6 py-5">
                <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={scrollToTop}
        >
          <img src={logo} className="h-12 w-auto" alt="Logo" />
          <span className="font-semibold text-lg text-black">Recipe</span>
        </div>

          <span className="text-blue-600 font-medium cursor-pointer hover:underline">
          Route
        </span>
      </div>

           <div className="w-full border-t py-4 text-center text-sm text-gray-500">
        © 2025 Nagy Osama™. All Rights Reserved.
      </div>
    </footer>
</>
}
