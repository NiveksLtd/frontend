import { Box, Container, Typography, Button, Card } from "@mui/material";
import {
  Terminal as TerminalIcon,
  FolderShared as FolderIcon,
  Router as RouterIcon,
  ArrowForward as ArrowForwardIcon,
} from "@mui/icons-material";
import { actualProjects } from "../../data/company";

const coreServicesHighlight = [
  {
    icon: <TerminalIcon sx={{ fontSize: 24, color: "#0077b6" }} />,
    title: "Software Development",
    description: "Custom enterprise software, web apps, and mobile solutions tailored to your operational workflows.",
  },
  {
    icon: <FolderIcon sx={{ fontSize: 24, color: "#0077b6" }} />,
    title: "EDMS & Digitization",
    description: "Transition to a paperless environment with our electronic document management systems and high-fidelity scanning services.",
  },
  {
    icon: <RouterIcon sx={{ fontSize: 24, color: "#0077b6" }} />,
    title: "ICT Infrastructure",
    description: "Robust networking and server management solutions designed for high availability and scalability.",
  },
];

export default function Hero({ onNavigate }) {
  const handleNav = (e, href) => {
    e.preventDefault();
    if (onNavigate) onNavigate(href);
  };

  const featuredProjects = actualProjects.slice(0, 3);

  return (
    <Box sx={{ width: "100%", bgcolor: "#ffffff", color: "#0b132b" }}>
      {/* ═══ HERO SECTION (Side-by-side layout) ═══ */}
      <Box
        sx={{
          py: { xs: 5, md: 7 },
          background: "linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%)",
          borderBottom: "1px solid #f1f5f9",
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "center",
              justifyContent: "space-between",
              gap: { xs: 5, md: 6 },
            }}
          >
            {/* Left: Text Content */}
            <Box sx={{ flex: { md: "0 0 55%" }, width: "100%" }}>
              <Box
                sx={{
                  display: "inline-block",
                  bgcolor: "rgba(0, 119, 182, 0.08)",
                  color: "#0077b6",
                  fontWeight: 800,
                  fontSize: "0.75rem",
                  letterSpacing: "0.15em",
                  px: 2,
                  py: 0.75,
                  borderRadius: "4px",
                  textTransform: "uppercase",
                  mb: 2,
                }}
              >
                NIVEKS TECHNOLOGIES LTD
              </Box>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: "2rem", sm: "2.5rem", md: "3.25rem" },
                  fontWeight: 900,
                  color: "#0b132b",
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                  mb: 2.5,
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                Empowering Enterprises Through Digital Innovation.
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: "0.95rem", md: "1.05rem" },
                  color: "#64748b",
                  lineHeight: 1.7,
                  mb: 4,
                  maxWidth: 540,
                }}
              >
                Niveks Technologies Ltd is an innovative ICT solutions provider delivering cutting-edge technology services that enable organizations to improve efficiency, enhance productivity and drive digital transformation.
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
                <Button
                  variant="contained"
                  onClick={(e) => handleNav(e, "#services")}
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                  sx={{
                    backgroundColor: "#0d6a8a",
                    "&:hover": { backgroundColor: "#0a5570" },
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    textTransform: "none",
                    px: 3.5,
                    py: 1.4,
                    borderRadius: "8px",
                    boxShadow: "0 4px 14px rgba(13,106,138,0.35)",
                  }}
                >
                  Get Started
                </Button>
                <Button
                  variant="outlined"
                  onClick={(e) => handleNav(e, "#clients")}
                  sx={{
                    borderColor: "#cbd5e0",
                    color: "#0a0a0a",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    textTransform: "none",
                    px: 3.5,
                    py: 1.4,
                    borderRadius: "8px",
                    "&:hover": { borderColor: "#0d7ea6", color: "#0d7ea6", backgroundColor: "transparent" },
                  }}
                >
                  View Portfolio
                </Button>
              </Box>
            </Box>

            {/* Right: Workspace Image Card */}
            <Box sx={{ flex: { md: "0 0 42%" }, width: "100%" }}>
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  height: { xs: 280, sm: 340, md: 380 },
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow: "0 20px 40px rgba(11, 19, 43, 0.12)",
                  border: "1px solid #f1f5f9",
                }}
              >
                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=900&q=80"
                  alt="Modern technology workspace at Niveks Technologies"
                  sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                {/* Overlay badge */}
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: "linear-gradient(to top, rgba(5,10,24,0.9) 0%, transparent 100%)",
                    px: 3,
                    py: 2.5,
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      fontSize: "0.65rem",
                      fontWeight: 800,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "#00b4d8",
                      display: "block",
                    }}
                  >
                    INNOVATION IN EVERY LINE OF CODE
                  </Typography>
                  <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.85)", fontSize: "0.8rem", mt: 0.5 }}>
                    Empowering the Digital Workforce with Niveks
                  </Typography>
                </Box>
                {/* Small floating stats card */}
                <Box
                  sx={{
                    position: "absolute",
                    top: 16,
                    right: 16,
                    bgcolor: "rgba(255, 255, 255, 0.95)",
                    backdropFilter: "blur(6px)",
                    borderRadius: "10px",
                    px: 2.5,
                    py: 1.5,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
                  }}
                >
                  <Typography sx={{ fontSize: "1.25rem", fontWeight: 800, color: "#0077b6", lineHeight: 1 }}>
                    5+
                  </Typography>
                  <Typography sx={{ fontSize: "0.65rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase", mt: 0.5 }}>
                    Clients Served
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ═══ CORE SERVICES SECTION (NO Subtitle) ═══ */}
      <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: "#ffffff" }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography variant="h2" sx={{ fontSize: { xs: "1.5rem", md: "1.75rem" }, fontWeight: 800, color: "#0b132b" }}>
              Core Services
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              gap: 3,
            }}
          >
            {coreServicesHighlight.map((svc, i) => (
              <Card
                key={i}
                variant="outlined"
                sx={{
                  borderColor: "#f1f5f9",
                  borderRadius: "12px",
                  p: 3.5,
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.5,
                  transition: "all 0.25s ease",
                  "&:hover": {
                    borderColor: "rgba(0, 119, 182, 0.3)",
                    boxShadow: "0 12px 24px rgba(0, 119, 182, 0.08)",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    bgcolor: "#f0f8ff",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {svc.icon}
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 800, color: "#0b132b", fontSize: "1.05rem", mt: 1 }}>
                  {svc.title}
                </Typography>
                <Typography variant="body2" sx={{ color: "#64748b", fontSize: "0.85rem", lineHeight: 1.6 }}>
                  {svc.description}
                </Typography>
                <Box sx={{ mt: "auto", pt: 2 }}>
                  <Button
                    onClick={(e) => handleNav(e, "#services")}
                    endIcon={<ArrowForwardIcon sx={{ fontSize: 13 }} />}
                    sx={{
                      color: "#0077b6",
                      "&:hover": { color: "#00b4d8", backgroundColor: "transparent" },
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      textTransform: "none",
                      p: 0,
                    }}
                  >
                    Learn More
                  </Button>
                </Box>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ═══ FEATURED PROJECTS SECTION ═══ */}
      <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: "#f8f9fa", borderTop: "1px solid #f1f5f9" }}>
        <Container maxWidth="lg">
          <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: { md: "flex-end" }, justifyContent: "space-between", gap: 2, mb: 4 }}>
            <Box>
              <Typography variant="h2" sx={{ fontSize: { xs: "1.5rem", md: "1.75rem" }, fontWeight: 800, color: "#0b132b", mb: 0.5 }}>
                Featured Projects
              </Typography>
              <Typography variant="body2" sx={{ color: "#94a3b8", fontSize: "0.85rem" }}>
                Actual technology projects delivered for our valued clients.
              </Typography>
            </Box>
            <Button
              onClick={(e) => handleNav(e, "#clients")}
              sx={{
                color: "#0077b6",
                fontWeight: 700,
                fontSize: "0.85rem",
                textTransform: "none",
                whiteSpace: "nowrap",
                alignSelf: { xs: "flex-start", md: "auto" },
                "&:hover": { color: "#00b4d8", backgroundColor: "transparent" },
              }}
            >
              View all projects →
            </Button>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              gap: 3,
            }}
          >
            {featuredProjects.map((project) => (
              <Card
                key={project.id}
                variant="outlined"
                sx={{
                  bgcolor: "#ffffff",
                  borderColor: "#f1f5f9",
                  borderRadius: "12px",
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    boxShadow: "0 16px 32px rgba(11, 19, 43, 0.08)",
                    transform: "translateY(-3px)",
                  },
                }}
              >
                <Box sx={{ height: 180, overflow: "hidden", position: "relative" }}>
                  <Box
                    component="img"
                    src={project.image}
                    alt={project.title}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.3s ease",
                      "&:hover": { transform: "scale(1.05)" },
                    }}
                  />
                </Box>
                <Box sx={{ p: 3, display: "flex", flexDirection: "column", gap: 1.25, flexGrow: 1 }}>
                  <Typography
                    sx={{
                      fontSize: "0.65rem",
                      fontWeight: 800,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#0077b6",
                    }}
                  >
                    {project.category}
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: "#0b132b", fontSize: "0.95rem", lineHeight: 1.35 }}>
                    {project.title}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "#0077b6", fontWeight: 700, fontSize: "0.75rem" }}>
                    Client: {project.client}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#64748b", fontSize: "0.8rem", lineHeight: 1.6 }}>
                    {project.description}
                  </Typography>
                  <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: "auto", pt: 1.5 }}>
                    <Box
                      sx={{
                        fontSize: "0.65rem",
                        fontWeight: 700,
                        px: 1.25,
                        py: 0.4,
                        bgcolor: "#f0f8ff",
                        color: "#0077b6",
                        borderRadius: "4px",
                      }}
                    >
                      {project.tag}
                    </Box>
                  </Box>
                </Box>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
