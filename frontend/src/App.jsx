import { useState, useEffect } from "react";
import "./index.css";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Overview from "./components/sections/Overview";
import Services from "./components/sections/Services";
import Approach from "./components/sections/Approach";
import Team from "./components/sections/Team";
import Clients from "./components/sections/Clients";
import Contact from "./components/sections/Contact";

function App() {
  const [currentPage, setCurrentPage] = useState("#hero");

  // Scroll to top on every page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const renderActiveView = () => {
    switch (currentPage) {
      case "#hero":
        return <Hero onNavigate={setCurrentPage} />;
      case "#overview":
        return (
          <>
            <Overview />
            <Team />
          </>
        );
      case "#services":
        return <Services onNavigate={setCurrentPage} />;
      case "#approach":
        return <Approach />;
      case "#clients":
        return <Clients onNavigate={setCurrentPage} />;
      case "#contact":
        return <Contact />;
      default:
        return <Hero onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-grow">
        <div key={currentPage} className="page-view">
          {renderActiveView()}
        </div>
      </main>
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}

export default App;
