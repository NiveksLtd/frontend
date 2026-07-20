import { useState, useEffect } from "react";
import { Box, Fab, Zoom } from "@mui/material";
import { WhatsApp as WhatsAppIcon } from "@mui/icons-material";
import "./index.css";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Overview from "./components/sections/Overview";
import Services from "./components/sections/Services";
import Approach from "./components/sections/Approach";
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
        return <Overview />;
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
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh", bgcolor: "#ffffff" }}>
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Box key={currentPage} className="page-view">
          {renderActiveView()}
        </Box>
      </Box>
      <Footer onNavigate={setCurrentPage} />

      {/* Floating WhatsApp Quick Contact */}
      <Zoom in={true}>
        <Fab
          aria-label="WhatsApp Support"
          href="https://wa.me/254712627360?text=Hi%20Niveks%20Technologies,%20I%20would%20like%20to%20inquire%20about%20your%20services."
          target="_blank"
          sx={{
            position: "fixed",
            bottom: 24,
            right: 24,
            backgroundColor: "#25d366",
            color: "#ffffff",
            "&:hover": { backgroundColor: "#128c7e" },
            zIndex: 2000,
            boxShadow: "0 6px 20px rgba(37,211,102,0.4)",
          }}
        >
          <WhatsAppIcon sx={{ fontSize: 30 }} />
        </Fab>
      </Zoom>
    </Box>
  );
}

export default App;
