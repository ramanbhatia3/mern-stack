import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

const App = () => {
  return (
    <div className="min-h-screen w-full bg-white text-black font-sans px-6 md:px-14 py-8 flex flex-col justify-between">
      <Navbar />
      <Hero />
    </div>
  );
};

export default App;