import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import navbar from "./components/navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./components/Home.jsx";
import Playing from "./pages/playing.jsx";
import Singing from "./pages/Singing.jsx";
import WatchingMovie from "./pages/watchingMovie.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";

function App() {
  return (
    <Router>w
      <NavbarComp />
      <div className="container mt-4 mb-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/playing" element={<Playing />} />
          <Route path="/singing" element={<Singing />} />
          <Route path="/watching-movie" element={<WatchingMovie />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
