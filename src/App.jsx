import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar"
import Home from "./home"
import About from "./about"
import Contact from "./Contact"
import Catalog from "./Catalog";
import Review from "./Review"

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/review" element={<Review />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
