import React, { useEffect, useState } from "react";
import Sidebar from "../components/partials/Sidebar";
import Topnav from "../components/partials/Topnav";

const Home = () => {
  document.title = "Homepage";
  const [wallpaper, setWallpaer] = useState(null);
  const GetHeaderWallpaer = async () => {
    try {
      const { data } = await axios.get('/trending/all');
      setWallpaer(data.results);
    } catch (e) {

    }
  }
  console.log(wallpaper)
  useEffect(() => {
    !wallpaper && GetHeaderWallpaer();
  }, [])
  return (
    <>
      <Sidebar />
      <div className="w-[80%] h-full ">
        <Topnav />
      </div>
    </>
  );
};

export default Home;
