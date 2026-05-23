import { useState } from "react";
import Navbar from "./components/Navbar";
import Carousel from "./components/Carousel";
import FlavorHighlights from "./components/FlavorHighlights";
import AboutUs from "./components/AboutUs";
import SocialFeed from "./components/SocialFeed";
import Products from "./pages/Products";
import Customize from "./pages/Customize";
import CustomizeBanner from "./components/CustomizeBanner";
import Footer from "./components/Footer";
import Legal from "./pages/Legal";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div>
      <Navbar setPage={setPage} />
      {page === "home" ? (
        <>
          <Carousel />
          <FlavorHighlights onFlavorClick={() => setPage("products")} />
          <CustomizeBanner onCustomizeClick={() => setPage("customize")} />
          <AboutUs />
          <SocialFeed />
        </>
      ) : page === "products" ? (
        <Products onBack={() => setPage("home")} />
      ) : page === "customize" ? (
        <Customize onBack={() => setPage("home")} />
      ) : page === "legal" ? (
        <Legal onBack={() => setPage("home")} />
      ) : page === "about" ? (
        <About onBack={() => setPage("home")} />
      ) : page === "contact" ? (
        <Contact onBack={() => setPage("home")} />
      ) : (
        <Products onBack={() => setPage("home")} />
      )}
      <Footer setPage={setPage} />
    </div>
  );
}

export default App;