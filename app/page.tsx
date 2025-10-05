import React from "react";
import Hero from "./components/Hero";
import Collections from "./components/Collections";
import Header from "./components/Header";
import Featured from "./components/Featured";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";

const page = () => {
  return (
    <div>
      <Header />
      <Hero />
      <Collections />
      <Featured />
      <Testimonials />
      <Contact />
    </div>
  );
};

export default page;
