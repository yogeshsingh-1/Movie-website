import React, { useEffect, useState } from "react";
import Sidebar from "../components/partials/Sidebar";
import Topnav from "../components/partials/Topnav";
import axios from "../utils/axios";
import Header from "../components/partials/Header";
import HorizontalCards from "../components/partials/HorizontalCards";
import { UNSAFE_createClientRoutesWithHMRRevalidationOptOut } from "react-router-dom";

const Home = () => {
  const [wallpaper, setWallpaper] = useState(null);
  const [cards, setCards] = useState(null);
  const [loading, setLoading] = useState(true);
  console.log(cards);
  const GetHeaderWallpaper = async () => {
    try {
      const { data } = await axios.get("/trending/movie/day");
      const results = data?.results || [];
      setCards(results);
      if (results.length > 0) {
        const randomIndex = Math.floor(Math.random() * results.length);
        setWallpaper(results[randomIndex]);
      } else {
        setWallpaper(null);
      }

      setLoading(false);
    } catch (error) {
      console.error("Error fetching wallpaper:", error);
      setLoading(false);
    }
  };
   const GetTradingWallpaper = async () => {
    try {
      const { data } = await axios.get("/trending/movie/day");
      const results = data?.results || [];
      setCards(results);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching wallpaper:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    document.title = "Homepage";
    GetHeaderWallpaper();
    GetTradingWallpaper();
  }, []);

  return (
    <>
      <Sidebar />
      <div className="w-[80%] h-full">
        <Topnav />
        {loading ? (
          <h1 className="text-xl p-4">Loading...</h1>
        ) : wallpaper ? (
          <>
            <Header data={wallpaper} />
            <HorizontalCards data={cards} />
          </>
        ) : (
          <h1 className="text-xl p-4 text-red-500">No data available.</h1>
        )}
      </div>
    </>
  );
};

export default Home;
