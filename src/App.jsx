import { useState } from "react";
import "./App.css";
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

  const renderPage = () => {
    if (page === "products") {
      return <Products onBack={() => setPage("home")} />;
    }

    if (page === "customize") {
      return <Customize onBack={() => setPage("home")} />;
    }

    if (page === "legal") {
      return <Legal onBack={() => setPage("home")} />;
    }

    if (page === "about") {
      return <About onBack={() => setPage("home")} />;
    }

    if (page === "contact") {
      return <Contact onBack={() => setPage("home")} />;
    }

    return (
      <>
        <Carousel onShopClick={() => setPage("products")} />
        <FlavorHighlights onFlavorClick={() => setPage("products")} />
        <CustomizeBanner onCustomizeClick={() => setPage("customize")} />
        <AboutUs />
        <SocialFeed />
      </>
    );
  };

  return (
    <div className="app-shell">
      <Navbar setPage={setPage} />
      {renderPage()}
      <Footer setPage={setPage} />
    </div>
  );
}

export default App;