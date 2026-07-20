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
    <Box sx={{ width: "100%" }}>
      {/* Top Header Contact Bar */}
      <Box
        sx={{
          bgcolor: "#050a18",
          borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
          fontSize: "0.75rem",
          py: 1,
          color: "rgba(255, 255, 255, 0.7)",
        }}
      >
        <Container maxWidth="lg" sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
              <PhoneIcon sx={{ fontSize: 14, color: "#00b4d8" }} />
              <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.7)" }}>
                Support:{" "}
                <Box
                  component="a"
                  href={`tel:${company.phone}`}
                  sx={{ color: "inherit", textDecoration: "none", fontWeight: 600, "&:hover": { color: "#00b4d8" } }}
                >
                  {company.phone}
                </Box>
              </Typography>
            </Box>
            <Typography variant="caption" sx={{ color: "rgba(255, 255, 255, 0.2)" }}>
              |
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
              <EmailIcon sx={{ fontSize: 14, color: "#00b4d8" }} />
              <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.7)" }}>
                Email:{" "}
                <Box
                  component="a"
                  href={`mailto:${company.email}`}
                  sx={{ color: "inherit", textDecoration: "none", fontWeight: 600, "&:hover": { color: "#00b4d8" } }}
                >
                  {company.email}
                </Box>
              </Typography>
            </Box>
            <Typography variant="caption" sx={{ color: "rgba(255, 255, 255, 0.2)", display: { xs: "none", md: "inline" } }}>
              |
            </Typography>
            <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 0.75 }}>
              <AccessTimeIcon sx={{ fontSize: 14, color: "#00b4d8" }} />
              <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.7)" }}>
                Hours: {company.operatingHours}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <IconButton
              href={company.socials.facebook}
              target="_blank"
              size="small"
              sx={{ color: "rgba(255,255,255,0.6)", "&:hover": { color: "#fff", bgcolor: "#0077b6" } }}
              aria-label="Facebook"
            >
              <FacebookIcon sx={{ fontSize: 16 }} />
            </IconButton>
            <IconButton
              href={company.socials.linkedin}
              target="_blank"
              size="small"
              sx={{ color: "rgba(255,255,255,0.6)", "&:hover": { color: "#fff", bgcolor: "#0077b6" } }}
              aria-label="LinkedIn"
            >
              <LinkedInIcon sx={{ fontSize: 16 }} />
            </IconButton>
            <IconButton
              href={company.socials.twitter}
              target="_blank"
              size="small"
              sx={{ color: "rgba(255,255,255,0.6)", "&:hover": { color: "#fff", bgcolor: "#0077b6" } }}
              aria-label="Twitter"
            >
              <TwitterIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Box>
        </Container>
      </Box>

      {/* Main AppBar Navigation */}
      <AppBar
        position={scrolled ? "fixed" : "relative"}
        elevation={scrolled ? 4 : 0}
        sx={{
          backgroundColor: scrolled ? "rgba(11, 19, 43, 0.98)" : "#0b132b",
          backdropFilter: scrolled ? "blur(10px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255, 255, 255, 0.05)" : "none",
          top: 0,
          left: 0,
          right: 0,
          transition: "all 0.3s ease",
          py: 0.5,
          zIndex: 1100,
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            {/* Logo */}
            <Box
              component="a"
              href="#hero"
              onClick={(e) => handleNavClick(e, "#hero")}
              sx={{ display: "flex", alignItems: "center", textDecoration: "none" }}
            >
              <img
                src={logoWhiteSvg}
                alt="Niveks Technologies"
                style={{ height: 38, width: "auto", maxWidth: 190, objectFit: "contain" }}
              />
            </Box>

            {/* Desktop Navigation Links */}
            <Box sx={{ display: { xs: "none", lg: "flex" }, alignItems: "center", gap: 1 }}>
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
              <Box sx={{ ml: 2 }}>
                <Button
                  variant="contained"
                  href="#contact"
                  onClick={(e) => handleNavClick(e, "#contact")}
                  sx={{
                    backgroundColor: "#0077b6",
                    "&:hover": { backgroundColor: "#00b4d8" },
                    color: "#ffffff",
                    fontWeight: 700,
                    px: 3,
                    py: 1.2,
                    borderRadius: "6px",
                    boxShadow: "0 4px 14px rgba(0,119,182,0.3)",
                    fontSize: "0.85rem",
                    textTransform: "none",
                  }}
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
              sx={{ display: { xs: "flex", lg: "none" }, color: "#ffffff" }}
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
        <List sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
          {navLinks.map((link) => (
            <ListItem key={link.href} disablePadding sx={{ width: "100%", textCenter: "center" }}>
              <ListItemButton
                component="a"
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                sx={{ width: "100%", justifyContent: "center", py: 1.5 }}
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
          <Box sx={{ width: "100%", px: 2, mt: 2 }}>
            <Button
              fullWidth
              variant="contained"
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              sx={{
                backgroundColor: "#0077b6",
                "&:hover": { backgroundColor: "#00b4d8" },
                color: "#ffffff",
                fontWeight: 700,
                py: 1.5,
                borderRadius: "6px",
                boxShadow: "0 4px 14px rgba(0,119,182,0.3)",
                textTransform: "none",
              }}
            >
              Get a Quote
            </Button>
          </Box>
        </List>
      </Drawer>
    </Box>
  );
}
