import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import CategorySection from "../components/CategorySection";
import PopularPlaces from "../components/PopularPlaces";
import StateSection from "../components/StateSection";

export default function Home() {
  return (
    <div>
      <Hero />
      <CategorySection />
      <PopularPlaces />
      <StateSection />
    </div>
  );
}

