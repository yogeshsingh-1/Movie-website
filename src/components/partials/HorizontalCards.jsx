import React from "react";
import { Link } from "react-router-dom";

const HorizontalCards = ({ data }) => {
  return (
    <div className="w-full h-[40vh] px-6">
      {/* Header Section */}
      <div className="w-full h-[5vh] flex justify-between items-center m-1">
        <h1 className="text-lg font-semibold text-gray-200">Trending</h1>
        <div className="relative">
          <select
            name="format"
            id="format"
            defaultValue="0"
            className="bg-zinc-800 text-gray-300 px-3 py-1 rounded-md text-sm outline-none focus:ring-2 focus:ring-blue-500 transition"
          >
            <option value="0" disabled>
              Select Genre
            </option>
            <option value="1">Action</option>
            <option value="2">Comedy</option>
            <option value="3">Drama</option>
            <option value="4">Sci-Fi</option>
            <option value="5">Horror</option>
          </select>
        </div>
      </div>

      {/* Cards Section */}
      <div className="w-full h-[34vh] flex gap-4 overflow-x-auto overflow-y-hidden rounded-md scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent">
        {data.map((d, i) => (
          <div
            key={i}
            className="rounded-lg overflow-hidden min-w-[18%] bg-zinc-900 shadow-md hover:scale-105 hover:shadow-lg transition-transform duration-200 ease-in-out"
          >
            <img
              src={`https://image.tmdb.org/t/p/original/${d.backdrop_path}`}
              alt={d.title || "Movie"}
              className="w-full h-[60%] object-cover"
            />
            <div className="text-white py-2 px-3">
              <h1 className="text-sm font-semibold truncate">{d.title}</h1>
              <p className="text-[11px] text-gray-300 leading-tight">
                {d.overview.slice(0, 80)}...
                <Link className="text-blue-400 text-[11px] hover:underline ml-1">
                  more
                </Link>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HorizontalCards;
