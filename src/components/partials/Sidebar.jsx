import React from "react";

import { Link } from "react-router-dom";

const Sidebar = () => {

 
  return (
    <div className="w-[20%] h-full   border-r border-zinc-200 p-5">
      <div className="">
        <h1 className="text-xl text-white font-serif ">
          <i className="ri-tv-fill mr-1 text-[#6556CD]"></i>
          <span className="">SCSDB.</span>
        </h1>
      </div>
      <nav className="flex flex-col text-zinc-400  mt-4">
        <h1 className="text-white text-[13px] font-semibold mb-2">New Feeds</h1>
        <Link
          className="text-xs text-zinc-400 font-sans hover:bg-[#6556CD] hover:bg-opacity-40 p-4  duration-300 hover:text-white rounded-lg"
          to="#"
        >
          <i className="ri-fire-fill mr-2 "></i>Trending
        </Link>
        <Link
          className="text-xs text-zinc-400 font-sans hover:bg-opacity-40 hover:bg-[#6556CD] p-4  duration-300 hover:text-white rounded-lg"
          to="#"
        >
          <i className="ri-bard-fill mr-2"></i>Popular
        </Link>
        <Link
          className="text-xs text-zinc-400 font-sans hover:bg-opacity-40 hover:bg-[#6556CD] p-4  duration-300 hover:text-white rounded-lg"
          to="#"
        >
          <i class="ri-movie-2-ai-fill mr-2"></i>Movies
        </Link>
        <Link
          className="text-xs text-zinc-400 font-sans hover:bg-opacity-40 hover:bg-[#6556CD] p-4  duration-300 hover:text-white rounded-lg"
          to="#"
        >
          <i class="ri-tv-line mr-2"></i>Tv Shows
        </Link>
        <Link
          className="text-xs text-zinc-400 font-sans  hover:bg-opacity-40 hover:bg-[#6556CD] p-4 duration-300 hover:text-white rounded-lg"
          to="#"
        >
          <i class="ri-team-fill mr-2"></i>People
        </Link>
      </nav>

      <hr className="border-none h-[1px] bg-zinc-400 my-2" />

      <nav className="flex flex-col text-zinc-400  mt-4">
        <h1 className="text-white text-[13px] font-semibold mb-2">
          Website Information
        </h1>
        <Link
          className="text-xs text-zinc-400 font-sans hover:bg-[#6556CD] p-4 hover:bg-opacity-40 duration-300 hover:text-white rounded-lg"
          to="#"
        >
          <i className="ri-information-2-fill mr-2"></i>About
        </Link>
        <Link
          className="text-xs text-zinc-400 font-sans hover:bg-[#6556CD] hover:bg-opacity-40  p-4  duration-300 hover:text-white rounded-lg"
          to="#"
        >
          <i class="ri-phone-fill mr-2"></i>Contact
        </Link>
      </nav>
    </div>
  );
};

export default Sidebar;
