import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./layouts/Home"
const App = () => {
  return (
    <div className="w-full h-screen bg-[#1F1E24]  flex ">
      <Routes>
        {/* public routes */}
        
        <Route path="/" element={<Home />} />
        {/* <Route path="" element={}/>
        <Route path="" element={}/> */}
      </Routes>
    </div>
  );
};

export default App;
