import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Fragrances } from "./pages/Fragrances";
import { About } from "./pages/About";
import { ConceptVideos } from "./pages/ConceptVideos";
import { Waitlist } from "./pages/Waitlist";
import { Contact } from "./pages/Contact";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/fragrances" element={<Fragrances />} />
            <Route path="/about" element={<About />} />
            <Route path="/videos" element={<ConceptVideos />} />
            <Route path="/waitlist" element={<Waitlist />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;