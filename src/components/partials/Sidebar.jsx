import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const navLinks = [
    {
      section: "New Feeds",
      links: [
        { icon: "ri-fire-fill", label: "Trending", to: "#" },
        { icon: "ri-bard-fill", label: "Popular", to: "#" },
        { icon: "ri-movie-2-fill", label: "Movies", to: "#" },
        { icon: "ri-tv-line", label: "TV Shows", to: "#" },
        { icon: "ri-team-fill", label: "People", to: "#" },
      ],
    },
    {
      section: "Website Information",
      links: [
        { icon: "ri-information-2-fill", label: "About", to: "#" },
        { icon: "ri-phone-fill", label: "Contact", to: "#" },
      ],
    },
  ];

  return (
    <aside className="w-[20%] min-h-screen bg-zinc-900 border-r border-zinc-800 p-5 hidden md:block">
      {/* Logo */}
      <div className="mb-6">
        <h1 className="text-2xl text-white font-bold font-serif flex items-center">
          <i className="ri-tv-fill mr-2 text-[#6556CD] text-3xl" />
          <span>SCSDB</span>
        </h1>
      </div>

      {/* Navigation Sections */}
      {navLinks.map((section, idx) => (
        <div key={idx} className="mb-6">
          <h2 className="text-white text-xs font-semibold uppercase tracking-wide mb-2">
            {section.section}
          </h2>
          <div className="flex flex-col gap-1">
            {section.links.map((link, index) => (
              <Link
                key={index}
                to={link.to}
                className="flex items-center gap-2 text-sm text-zinc-400 py-2 px-3 rounded-lg hover:bg-[#6556CD] hover:bg-opacity-30 hover:text-white transition-colors duration-200"
              >
                <i className={`${link.icon} text-base`} />
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      ))}

      {/* Footer (optional) */}
      <div className="mt-auto text-xs text-zinc-500 text-center">
        © {new Date().getFullYear()} SCSDB. All rights reserved.
      </div>
    </aside>
  );
};

export default Sidebar;
