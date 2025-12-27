

import React from "react";
import plate2 from '../../assets/plate2.png'
import logo from '../../assets/logo.png'


export default function Sidebar() {
  return   <>
          <aside className="hidden md:flex flex-col w-64 bg-white shadow-lg">
        <div className="flex items-center justify-center h-16 ">
          <img src={logo} className="w-60 h-32" alt="Logo" />
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2 mt-3">
          <a className="flex items-center px-4 py-2 rounded-lg bg-orange-300 text-orange-600 font-medium">
             <img src={plate2} className="w-5 h-5 mr-2" alt="Logo" />
            Meals
          </a>
         <a className="flex items-center px-4 py-2 rounded-lg border border-black text-black-600 font-medium">
  <img src={plate2} className="w-5 h-5 mr-2" alt="Logo" />
  Ingredients
    </a>

         <a className="flex items-center px-4 py-2 rounded-lg border border-black text-black-600 font-medium">
            <img src={plate2} className="w-5 h-5 mr-2" alt="Logo" />
            Area
          </a>
        </nav>
      </aside>
    </>
 }
