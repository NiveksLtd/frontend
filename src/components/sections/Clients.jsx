import { useState } from "react";
import { Box, Container, Typography, Card, Button } from "@mui/material";
import {
  Gavel as GavelIcon,
  Commute as CommuteIcon,
  School as SchoolIcon,
  Engineering as EngineeringIcon,
  AccountBalance as AccountBalanceIcon,
  FormatQuote as QuoteIcon,
} from "@mui/icons-material";
import { clients, testimonials, actualProjects } from "../../data/company";

const filterTabs = ["All Projects", "CCTV & Security", "Digitization & ICT", "Equipment Supply", "IT Support", "Infrastructure"];

const clientIcons = {
  school: <SchoolIcon sx={{ fontSize: 28, color: "#0077b6" }} />,
  legal: <GavelIcon sx={{ fontSize: 28, color: "#0077b6" }} />,
  engineering: <EngineeringIcon sx={{ fontSize: 28, color: "#0077b6" }} />,
  roads: <CommuteIcon sx={{ fontSize: 28, color: "#0077b6" }} />,
  finance: <AccountBalanceIcon sx={{ fontSize: 28, color: "#0077b6" }} />,
};

export default function Clients({ onNavigate }) {
  const [activeTab, setActiveTab] = useState("All Projects");

  const filteredProjects = actualProjects.filter((p) => {
    if (activeTab === "All Projects") return true;
    if (activeTab === "CCTV & Security") return p.category.includes("CCTV");
    if (activeTab === "Digitization & ICT") return p.category.includes("DIGITIZATION");
    if (activeTab === "Equipment Supply") return p.category.includes("EQUIPMENT");
    if (activeTab === "IT Support") return p.category.includes("IT SUPPORT");
    if (activeTab === "Infrastructure") return p.category.includes("INFRASTRUCTURE");
    return false;
  });

  return (
    <Box sx={{ width: "100%", bgcolor: "#ffffff", color: "#0b132b" }}>
      {/* ═══ PAGE HEADER ═══ */}
      <Box sx={{ pt: { xs: 5, md: 6 }, pb: { xs: 4, md: 5 }, borderBottom: "1px solid #f1f5f9" }}>
        <Container maxWidth="lg">
          <Typography
            sx={{
              fontSize: "0.65rem",
              fontWeight: 800,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#0077b6",
              mb: 1,
            }}
          >
            OUR WORK & CLIENTS
          </Typography>
          <Typography
            variant="h1"
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: { xs: "1.75rem", md: "2.25rem" },
              fontWeight: 800,
              color: "#0b132b",
              lineHeight: 1.2,
              mb: 2,
              maxWidth: 600,
            }}
          >
            Engineering solutions for our valued clients.
          </Typography>
          <Typography variant="body2" sx={{ color: "#64748b", fontSize: "0.9rem", maxWidth: 540, lineHeight: 1.7 }}>
            A showcase of actual projects successfully delivered across public institutions, legal practices, utility firms, and enterprise clients.
          </Typography>
        </Container>
      </Box>

      {/* ═══ FILTER TABS ═══ */}
      <Box sx={{ py: 2, borderBottom: "1px solid #f1f5f9", position: "sticky", top: 0, bgcolor: "#ffffff", zIndex: 10 }}>
        <Container maxWidth="lg">
          <Box sx={{ display: "flex", gap: 1.5, overflowX: "auto", pb: 0.5, className: "no-scrollbar" }}>
            {filterTabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <Button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  size="small"
                  sx={{
                    px: 2,
                    py: 0.75,
                    borderRadius: "6px",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                    textTransform: "none",
                    bgcolor: isActive ? "#0b132b" : "#ffffff",
                    color: isActive ? "#ffffff" : "#475569",
                    border: "1px solid",
                    borderColor: isActive ? "#0b132b" : "#e2e8f0",
                    "&:hover": {
                      bgcolor: isActive ? "#0b132b" : "rgba(0, 119, 182, 0.05)",
                      borderColor: isActive ? "#0b132b" : "#0077b6",
                      color: isActive ? "#ffffff" : "#0077b6",
                    },
                  }}
                >
                  {tab}
                </Button>
              );
            })}
          </Box>
        </Container>
      </Box>

      {/* ═══ PORTFOLIO PROJECTS GRID (Actual projects) ═══ */}
      <Box sx={{ py: { xs: 4, md: 6 } }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
              gap: 3,
            }}
          >
            {filteredProjects.map((project) => (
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
                {/* Project image */}
                <Box sx={{ height: 180, overflow: "hidden", position: "relative", bgcolor: "#e2e8f0" }}>
                  <Box
                    component="img"
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.3s ease",
                      "&:hover": { transform: "scale(1.05)" },
                    }}
                  />
                  {/* Category badge overlay */}
                  <Box sx={{ position: "absolute", top: 12, left: 12, right: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Box
                      sx={{
                        fontSize: "0.6rem",
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        bgcolor: "rgba(255, 255, 255, 0.92)",
                        backdropFilter: "blur(4px)",
                        color: "#0077b6",
                        px: 1.25,
                        py: 0.5,
                        borderRadius: "4px",
                      }}
                    >
                      {project.category}
                    </Box>
                  </Box>
                </Box>

                {/* Content */}
                <Box sx={{ p: 3, display: "flex", flexDirection: "column", gap: 1, flexGrow: 1 }}>
                  <Typography variant="caption" sx={{ color: "#0077b6", fontWeight: 800, fontSize: "0.75rem", textTransform: "uppercase" }}>
                    Client: {project.client}
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: "#0b132b", fontSize: "0.95rem", lineHeight: 1.35 }}>
                    {project.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#64748b", fontSize: "0.8rem", lineHeight: 1.6 }}>
                    {project.description}
                  </Typography>
                </Box>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ═══ CLIENTS SERVED (5 Key Clients) ═══ */}
      <Box sx={{ py: { xs: 4, md: 5 }, bgcolor: "#f8f9fa", borderTop: "1px solid #f1f5f9" }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography variant="h3" sx={{ fontSize: { xs: "1.25rem", md: "1.5rem" }, fontWeight: 800, color: "#0b132b", mb: 0.75 }}>
              Key Clients Served
            </Typography>
            <Typography variant="body2" sx={{ color: "#94a3b8", fontSize: "0.8rem" }}>
              Public institutions, legal practices, and private firms that rely on Niveks Technologies.
            </Typography>
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(3, 1fr)", md: "repeat(5, 1fr)" },
              gap: 2.5,
            }}
          >
            {clients.map((client, index) => (
              <Card
                key={index}
                variant="outlined"
                sx={{
                  bgcolor: "#ffffff",
                  borderColor: "#f1f5f9",
                  borderRadius: "12px",
                  p: 2.5,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 1.25,
                  transition: "all 0.2s ease",
                  "&:hover": {
                    borderColor: "rgba(0, 119, 182, 0.2)",
                    boxShadow: "0 6px 16px rgba(0, 119, 182, 0.06)",
                  },
                }}
              >
                {clientIcons[client.iconId]}
                <Typography variant="caption" sx={{ fontWeight: 800, color: "#0b132b", fontSize: "0.75rem", lineHeight: 1.3 }}>
                  {client.name}
                </Typography>
                <Typography sx={{ fontSize: "0.6rem", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  {client.sector}
                </Typography>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ═══ TESTIMONIALS ═══ */}
      <Box sx={{ py: { xs: 4, md: 6 }, bgcolor: "#ffffff", borderTop: "1px solid #f1f5f9" }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 6 }}>
            <Typography variant="h3" sx={{ fontSize: { xs: "1.25rem", md: "1.5rem" }, fontWeight: 800, color: "#0b132b" }}>
              What our clients say
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              gap: 3,
            }}
          >
            {testimonials.map((t, index) => (
              <Card
                key={index}
                variant="outlined"
                sx={{
                  bgcolor: "#f8f9fa",
                  borderColor: "#f1f5f9",
                  p: 3.5,
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                  borderRadius: "16px",
                }}
              >
                <QuoteIcon sx={{ fontSize: 28, color: "#0077b6", opacity: 0.4 }} />
                <Typography variant="body2" sx={{ color: "#475569", fontSize: "0.85rem", lineHeight: 1.7, fontStyle: "italic", flexGrow: 1 }}>
                  "{t.quote}"
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: "auto", pt: 2, borderTop: "1px solid #e2e8f0" }}>
                  <Box
                    sx={{
                      width: 38,
                      height: 38,
                      bgcolor: "rgba(0, 119, 182, 0.1)",
                      border: "1px solid rgba(0, 119, 182, 0.2)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.875rem",
                      fontWeight: 800,
                      color: "#0077b6",
                      flexShrink: 0,
                    }}
                  >
                    {t.role[0]}
                  </Box>
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#0b132b", fontSize: "0.85rem" }}>
                      {t.role}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "#94a3b8", fontSize: "0.7rem" }}>
                      {t.author}
                    </Typography>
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
