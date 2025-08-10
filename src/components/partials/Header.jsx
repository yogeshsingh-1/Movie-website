import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Header = ({ data }) => {
  const title = data.title || data.name;
  const date = data.release_date || data.first_air_date || "N/A";
  const mediaType = data.media_type ? data.media_type.toUpperCase() : "MEDIA";
  const imageUrl = `https://image.tmdb.org/t/p/original/${
    data.backdrop_path || data.poster_path
  }`;

  const [loaded, setLoaded] = useState(false);

  // Preload image for fade-in effect
  useEffect(() => {
    const img = new Image();
    img.src = imageUrl;
    img.onload = () => setLoaded(true);
  }, [imageUrl]);

  return (
    <header className="w-full h-[50vh] relative text-white overflow-hidden bg-black">
      {/* Background Image Layer */}
      <div
        className={`absolute inset-0 z-0 transition-opacity duration-700 ease-in-out ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundImage: `linear-gradient(to top, rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.15)), url(${imageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          filter: "brightness(1.1) contrast(1.1) saturate(1.2)",
        }}
      ></div>

      {/* Placeholder while loading */}
      {!loaded && <div className="absolute inset-0 bg-zinc-900" />}

      {/* Overlay for text readability */}
      <div className="absolute inset-0 bg-black/20 z-0" />

      {/* Content */}
      <div className="relative z-10 px-4 md:px-16 h-full flex items-center max-w-3xl">
        <div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 leading-tight drop-shadow-md">
            {title}
          </h1>

          {data.overview && (
            <p className="text-sm md:text-base text-zinc-200 mb-5 leading-relaxed line-clamp-3 drop-shadow">
              {data.overview.slice(0, 200)}...
            </p>
          )}

          <div className="flex flex-wrap gap-4 text-sm text-zinc-200 mb-6">
            <div className="flex items-center gap-2 bg-[#6556CD] bg-opacity-20 px-3 py-1 rounded-full">
              <i className="ri-movie-2-fill text-lg text-[#6556CD]" />
              <span className="uppercase font-medium">{mediaType}</span>
            </div>
            <div className="flex items-center gap-2 bg-[#6556CD] bg-opacity-20 px-3 py-1 rounded-full">
              <i className="ri-calendar-2-fill text-lg text-[#6556CD]" />
              <span className="font-medium">
                {new Date(date).toLocaleDateString()}
              </span>
            </div>
          </div>

          <Link
            to={`/watch/${data.id}`}
            className="inline-flex items-center bg-[#6556CD] hover:bg-[#5746b3] text-white font-semibold px-5 py-2 rounded-lg transition duration-300 text-sm shadow-md"
          >
            <i className="ri-play-fill mr-2 text-lg"></i>
            Watch Trailer
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
