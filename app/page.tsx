import React from "react";
import Hero from "./components/Hero";
import Collections from "./components/Collections";
import Header from "./components/Header";

const page = () => {
  return (
    <div>
      <Header/>
      <Hero />
      <Collections/>
    </div>
  );
};

export default page;
