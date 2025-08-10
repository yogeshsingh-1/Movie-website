import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import axios from "../../utils/axios";
import { useQuery } from "@tanstack/react-query";
import noimage from "./noimage.png";
import _ from "lodash";

const Topnav = () => {
  const [value, setValue] = useState("");
  const inputRef = useRef(null);

  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = _.debounce(() => {
      setDebouncedValue(value);
    }, 500);

    handler();
    return () => {
      handler.cancel();
    };
  }, [value]);

  const { data, isLoading } = useQuery({
    queryKey: ["movies", debouncedValue],
    queryFn: async () => {
      if (!debouncedValue.trim()) return { results: [] };
      const res = await axios.get(`search/movie?query=${debouncedValue}`);
      return res.data;
    },
    enabled: debouncedValue.trim().length > 0,
  });

  useEffect(() => {
    if (!isLoading && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isLoading]);

  return (
    <div className="h-[10vh] w-full relative flex justify-center items-center py-4 px-4 sm:px-6 md:px-12">
      {/* Search Box */}
      <div className="w-full sm:w-[80%] md:w-[60%] bg-zinc-800 rounded-lg flex items-center px-4 py-2 shadow-md relative">
        <i className="ri-search-2-line text-zinc-400 text-xl mr-2"></i>
        <input
          ref={inputRef}
          onChange={(e) => setValue(e.target.value)}
          type="text"
          placeholder="Search for movies..."
          value={value}
          className="w-full bg-transparent text-white placeholder:text-gray-400 outline-none border-none text-sm sm:text-base"
        />
        {value && (
          <i
            onClick={() => setValue("")}
            className="ri-close-fill text-zinc-400 text-xl ml-2 cursor-pointer hover:text-white duration-200"
          ></i>
        )}

        {/* Search Results Dropdown */}
        {data?.results?.length > 0 && (
          <div className="absolute top-[110%] left-0 w-full max-h-[50vh] overflow-y-auto bg-zinc-900 rounded-md z-50 shadow-lg">
            {data.results.map((result, i) => (
              <Link
                key={i}
                to={`/movie/${result.id}`}
                className="flex items-center p-3 border-b border-zinc-700 hover:bg-zinc-700 duration-200"
              >
                <img
                  src={
                    result.poster_path || result.profile_path
                      ? `https://image.tmdb.org/t/p/w500/${
                          result.poster_path || result.profile_path
                        }`
                      : noimage
                  }
                  alt={result.title}
                  className="w-14 h-14 object-cover rounded shadow"
                />
                <div className="ml-4 text-white text-sm font-medium line-clamp-2">
                  {result.title || result.name}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Topnav;
