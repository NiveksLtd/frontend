import { useState, useEffect } from "react";
import logoWhiteSvg from "../../assets/logo-white.svg";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Container,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  AccessTime as AccessTimeIcon,
  Facebook as FacebookIcon,
  LinkedIn as LinkedInIcon,
  Twitter as TwitterIcon,
} from "@mui/icons-material";
import { company } from "../../data/company";

export default function Navbar({ currentPage, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    onNavigate(href);
    setMobileOpen(false);
  };

  const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "About Us", href: "#overview" },
    { label: "Services", href: "#services" },
    { label: "Our Approach", href: "#approach" },
    { label: "Projects", href: "#clients" },
    { label: "Contact Us", href: "#contact" },
  ];

  return (
    <Box className="w-full">
      {/* Top Header Contact Bar */}
      <Box className="bg-[#050a18] border-b border-white/10 text-xs py-2.5 text-white/70">
        <Container maxWidth="lg" className="flex justify-between items-center">
          <Box className="flex items-center gap-4 flex-wrap">
            <Box className="flex items-center gap-1.5">
              <PhoneIcon sx={{ fontSize: 14 }} className="text-[#00b4d8]" />
              <span>Support: <a href={`tel:${company.phone}`} className="hover:text-[#00b4d8] font-medium transition-colors">{company.phone}</a></span>
            </Box>
            <span className="text-white/20">|</span>
            <Box className="flex items-center gap-1.5">
              <EmailIcon sx={{ fontSize: 14 }} className="text-[#00b4d8]" />
              <span>Email: <a href={`mailto:${company.email}`} className="hover:text-[#00b4d8] font-medium transition-colors">{company.email}</a></span>
            </Box>
            <span className="text-white/20 hidden md:inline">|</span>
            <Box className="hidden md:flex items-center gap-1.5">
              <AccessTimeIcon sx={{ fontSize: 14 }} className="text-[#00b4d8]" />
              <span>Hours: {company.operatingHours}</span>
            </Box>
          </Box>
          <Box className="flex items-center gap-2">
            <IconButton href={company.socials.facebook} target="_blank" size="small" className="text-white/60 hover:text-white hover:bg-[#0077b6] transition-all" aria-label="Facebook">
              <FacebookIcon sx={{ fontSize: 16 }} />
            </IconButton>
            <IconButton href={company.socials.linkedin} target="_blank" size="small" className="text-white/60 hover:text-white hover:bg-[#0077b6] transition-all" aria-label="LinkedIn">
              <LinkedInIcon sx={{ fontSize: 16 }} />
            </IconButton>
            <IconButton href={company.socials.twitter} target="_blank" size="small" className="text-white/60 hover:text-white hover:bg-[#0077b6] transition-all" aria-label="Twitter">
              <TwitterIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Box>
        </Container>
      </Box>

      {/* Main AppBar Navigation */}
      <AppBar
        position={scrolled ? "fixed" : "absolute"}
        elevation={scrolled ? 4 : 0}
        sx={{
          backgroundColor: scrolled ? "rgba(11, 19, 43, 0.98)" : "#0b132b",
          backdropFilter: scrolled ? "blur(10px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255, 255, 255, 0.05)" : "none",
          top: scrolled ? 0 : "auto",
          transition: "all 0.3s ease",
        }}
        className="w-full py-1 md:py-2"
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters className="flex justify-between items-center">
            {/* Logo */}
            <Box
              component="a"
              href="#hero"
              onClick={(e) => handleNavClick(e, "#hero")}
              className="flex items-center no-underline"
            >
              <img
                src={logoWhiteSvg}
                alt="Niveks Technologies"
                className="h-9 md:h-10 w-auto object-contain"
                style={{ maxWidth: 190 }}
              />
            </Box>

            {/* Desktop Navigation Links */}
            <Box className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Button
                  key={link.href}
                  component="a"
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  sx={{
                    color: currentPage === link.href ? "#00b4d8" : "rgba(255, 255, 255, 0.85)",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    textTransform: "none",
                    px: 2,
                    py: 1,
                    borderRadius: "4px",
                    "&:hover": {
                      color: "#00b4d8",
                      backgroundColor: "transparent",
                    },
                  }}
                >
                  {link.label}
                </Button>
              ))}
              <Box className="ml-4">
                <Button
                  variant="contained"
                  href="#contact"
                  onClick={(e) => handleNavClick(e, "#contact")}
                  className="bg-[#0077b6] hover:bg-[#00b4d8] text-white font-bold px-6 py-3 rounded shadow-lg shadow-[#0077b6]/30 transition-all text-sm normal-case"
                >
                  Get a Quote
                </Button>
              </Box>
            </Box>

            {/* Hamburger Button for Mobile */}
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              className="lg:hidden text-white"
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Drawer for Mobile Navigation */}
      <Drawer
        anchor="top"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        PaperProps={{
          sx: {
            backgroundColor: "#0b132b",
            borderBottom: "3px solid #0077b6",
            padding: "2.5rem 1.5rem 1.5rem",
            boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
          },
        }}
      >
        <List className="flex flex-col items-center gap-3">
          {navLinks.map((link) => (
            <ListItem key={link.href} disablePadding className="w-full text-center">
              <ListItemButton
                component="a"
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="w-full text-center py-2"
              >
                <ListItemText
                  primary={link.label}
                  primaryTypographyProps={{
                    sx: {
                      color: currentPage === link.href ? "#00b4d8" : "#ffffff",
                      fontWeight: 700,
                      fontSize: "1.05rem",
                      textAlign: "center",
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
          <Box className="w-full px-4 mt-2">
            <Button
              fullWidth
              variant="contained"
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="bg-[#0077b6] hover:bg-[#00b4d8] text-white font-bold py-3 rounded shadow-lg shadow-[#0077b6]/30 normal-case"
            >
              Get a Quote
            </Button>
          </Box>
        </List>
      </Drawer>
    </Box>
  );
}
