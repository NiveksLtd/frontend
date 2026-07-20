import { Box, Container, Typography, Grid, IconButton } from "@mui/material";
import logoWhiteSvg from "../../assets/logo-white.svg";
import {
  Phone as PhoneIcon,
  Email as EmailIcon,
  Room as RoomIcon,
  AccessTime as AccessTimeIcon,
  Facebook as FacebookIcon,
  LinkedIn as LinkedInIcon,
  Twitter as TwitterIcon,
} from "@mui/icons-material";
import { company } from "../../data/company";

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    onNavigate(id);
  };

  const linkStyle = {
    color: "rgba(255, 255, 255, 0.7)",
    textDecoration: "none",
    fontSize: "0.875rem",
    transition: "all 0.2s ease",
    display: "inline-block",
    "&:hover": {
      color: "#00b4d8",
      transform: "translateX(4px)",
    },
  };

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#050a18",
        color: "rgba(255, 255, 255, 0.7)",
        borderTop: "2px solid #0077b6",
        pt: 8,
        mt: "auto",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={5} sx={{ pb: 6 }}>
          {/* Brand/Summary Column */}
          <Grid item xs={12} md={6} lg={4} sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <img
                src={logoWhiteSvg}
                alt="Niveks Technologies"
                style={{ height: 36, width: "auto", maxWidth: 190, objectFit: "contain" }}
              />
            </Box>
            <Typography variant="body2" sx={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "0.875rem", lineHeight: 1.7 }}>
              We are dedicated to delivering cutting-edge technology services that empower organizations to improve efficiency, enhance productivity, and drive digital transformation.
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mt: 1 }}>
              <IconButton
                href={company.socials.facebook}
                target="_blank"
                size="small"
                sx={{
                  color: "rgba(255, 255, 255, 0.6)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "50%",
                  "&:hover": { color: "#ffffff", bgcolor: "#00b4d8" },
                }}
                aria-label="Facebook"
              >
                <FacebookIcon sx={{ fontSize: 16 }} />
              </IconButton>
              <IconButton
                href={company.socials.linkedin}
                target="_blank"
                size="small"
                sx={{
                  color: "rgba(255, 255, 255, 0.6)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "50%",
                  "&:hover": { color: "#ffffff", bgcolor: "#00b4d8" },
                }}
                aria-label="LinkedIn"
              >
                <LinkedInIcon sx={{ fontSize: 16 }} />
              </IconButton>
              <IconButton
                href={company.socials.twitter}
                target="_blank"
                size="small"
                sx={{
                  color: "rgba(255, 255, 255, 0.6)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "50%",
                  "&:hover": { color: "#ffffff", bgcolor: "#00b4d8" },
                }}
                aria-label="Twitter"
              >
                <TwitterIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Box>
          </Grid>

          {/* Quick Links Column */}
          <Grid item xs={12} sm={6} md={3} lg={2} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Typography
              variant="subtitle1"
              sx={{
                color: "#ffffff",
                fontWeight: 700,
                position: "relative",
                pb: 1,
                "&::after": {
                  content: '""',
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: 40,
                  height: 2,
                  bgcolor: "#00b4d8",
                },
              }}
            >
              Quick Links
            </Typography>
            <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, display: "flex", flexDirection: "column", gap: 1.25 }}>
              <Box component="li">
                <Box component="a" href="#hero" onClick={(e) => handleLinkClick(e, "#hero")} sx={linkStyle}>
                  Home
                </Box>
              </Box>
              <Box component="li">
                <Box component="a" href="#overview" onClick={(e) => handleLinkClick(e, "#overview")} sx={linkStyle}>
                  About Us
                </Box>
              </Box>
              <Box component="li">
                <Box component="a" href="#services" onClick={(e) => handleLinkClick(e, "#services")} sx={linkStyle}>
                  Our Services
                </Box>
              </Box>
              <Box component="li">
                <Box component="a" href="#approach" onClick={(e) => handleLinkClick(e, "#approach")} sx={linkStyle}>
                  Our Approach
                </Box>
              </Box>
              <Box component="li">
                <Box component="a" href="#clients" onClick={(e) => handleLinkClick(e, "#clients")} sx={linkStyle}>
                  Projects
                </Box>
              </Box>
              <Box component="li">
                <Box component="a" href="#contact" onClick={(e) => handleLinkClick(e, "#contact")} sx={linkStyle}>
                  Contact Us
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Services Column */}
          <Grid item xs={12} sm={6} md={3} lg={2} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Typography
              variant="subtitle1"
              sx={{
                color: "#ffffff",
                fontWeight: 700,
                position: "relative",
                pb: 1,
                "&::after": {
                  content: '""',
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: 40,
                  height: 2,
                  bgcolor: "#00b4d8",
                },
              }}
            >
              Services
            </Typography>
            <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, display: "flex", flexDirection: "column", gap: 1.25 }}>
              <Box component="li">
                <Box component="a" href="#services" onClick={(e) => handleLinkClick(e, "#services")} sx={linkStyle}>
                  Software Dev
                </Box>
              </Box>
              <Box component="li">
                <Box component="a" href="#services" onClick={(e) => handleLinkClick(e, "#services")} sx={linkStyle}>
                  EDMS & CMS
                </Box>
              </Box>
              <Box component="li">
                <Box component="a" href="#services" onClick={(e) => handleLinkClick(e, "#services")} sx={linkStyle}>
                  Digitization
                </Box>
              </Box>
              <Box component="li">
                <Box component="a" href="#services" onClick={(e) => handleLinkClick(e, "#services")} sx={linkStyle}>
                  IT Infrastructure
                </Box>
              </Box>
              <Box component="li">
                <Box component="a" href="#services" onClick={(e) => handleLinkClick(e, "#services")} sx={linkStyle}>
                  Cybersecurity
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Contact Info Column */}
          <Grid item xs={12} md={6} lg={4} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Typography
              variant="subtitle1"
              sx={{
                color: "#ffffff",
                fontWeight: 700,
                position: "relative",
                pb: 1,
                "&::after": {
                  content: '""',
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: 40,
                  height: 2,
                  bgcolor: "#00b4d8",
                },
              }}
            >
              Contact Info
            </Typography>
            <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, display: "flex", flexDirection: "column", gap: 2 }}>
              <Box component="li" sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}>
                <RoomIcon sx={{ fontSize: 18, color: "#00b4d8", mt: 0.5, flexShrink: 0 }} />
                <Typography variant="body2" sx={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "0.875rem" }}>
                  {company.address}
                </Typography>
              </Box>
              <Box component="li" sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}>
                <PhoneIcon sx={{ fontSize: 18, color: "#00b4d8", mt: 0.5, flexShrink: 0 }} />
                <Typography
                  component="a"
                  href={`tel:${company.phone}`}
                  variant="body2"
                  sx={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "0.875rem", textDecoration: "none", "&:hover": { color: "#00b4d8" } }}
                >
                  {company.phone}
                </Typography>
              </Box>
              <Box component="li" sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}>
                <EmailIcon sx={{ fontSize: 18, color: "#00b4d8", mt: 0.5, flexShrink: 0 }} />
                <Typography
                  component="a"
                  href={`mailto:${company.email}`}
                  variant="body2"
                  sx={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "0.875rem", textDecoration: "none", "&:hover": { color: "#00b4d8" } }}
                >
                  {company.email}
                </Typography>
              </Box>
              <Box component="li" sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}>
                <AccessTimeIcon sx={{ fontSize: 18, color: "#00b4d8", mt: 0.5, flexShrink: 0 }} />
                <Typography variant="body2" sx={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "0.875rem" }}>
                  {company.operatingHours}
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Bottom copyright segment */}
      <Box sx={{ bgcolor: "#030610", py: 3, borderTop: "1px solid rgba(255, 255, 255, 0.05)", fontSize: "0.75rem" }}>
        <Container maxWidth="lg" sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1 }}>
          <Typography variant="caption" sx={{ color: "rgba(255, 255, 255, 0.4)" }}>
            © {currentYear} {company.name}. All rights reserved.
          </Typography>
          <Typography variant="caption" sx={{ color: "rgba(255, 255, 255, 0.4)" }}>
            Headquartered in Nairobi, Kenya 🇰🇪
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
