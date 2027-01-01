import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar"
import Home from "./home"
import About from "./about"
import Contact from "./Contact"
import Catalog from "./Catalog"
import Review from "./Review"
import PropertyDetails from "./components/PropertyDetails"

function MainWebsite() {
  return (
    <>
    <Navbar />

    <section id="home">
      <Home />
    </section>

    <section id="about">
      <About />
    </section>

    <section id="catalog">
      <Catalog />
    </section>

    <section id="review">
      <Review />
    </section>

    <section id="contact">
      <Contact />
    </section>
    </>
  );
}

function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<MainWebsite />} />
      <Route path="/property/:id" element={<PropertyDetails />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App;
