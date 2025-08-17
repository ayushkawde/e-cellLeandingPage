import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Upcoming from "./components/upcoming";
import Achievements from "./components/Achievements";
import Register from "./components/Register";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-sans">
      <Header />
      <Hero />
      <About />
      <Upcoming />
      <Achievements />
      <Register />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
