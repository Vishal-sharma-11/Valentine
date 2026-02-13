import "./App.css";
import React from "react";
import Hero from "./components/Hero";
import LoveLetter from "./components/Loveletter";
import FloatingHearts from "./components/FloatingHearts";
import Quiz from "./components/Quiz";
import HappyValentine from "./components/HappyValentine";
import SomethingForYou from "./components/SomethingForYou";
import PhotoGallery from "./components/PhotoGallery";
import LoveLetterPage from "./components/LoveLetterPage";
import ValentineQuestion from "./components/ValentineQuestion";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Footer from "./components/Footer";

function ScrollToHash() {
  const { hash } = useLocation();

  React.useEffect(() => {
    if (!hash) return;
    const id = hash.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [hash]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route
          path="/home"
          element={
            <>
              <FloatingHearts />
              <HappyValentine />
              <LoveLetter />
              <SomethingForYou />
              <Footer />
            </>
          }
        />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/photo-gallery" element={<PhotoGallery />} />
        <Route path="/love-letter" element={<LoveLetterPage />} />
        <Route path="/valentine-question" element={<ValentineQuestion />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
