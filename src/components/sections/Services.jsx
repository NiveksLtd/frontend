import { Box, Container, Typography, Button, Card } from "@mui/material";
import {
  Terminal as TerminalIcon,
  FolderShared as FolderIcon,
  Router as RouterIcon,
  Videocam as CctvIcon,
  Shield as CyberIcon,
  School as TrainingIcon,
  ArrowForward as ArrowForwardIcon,
  Inventory as ArchiveIcon,
} from "@mui/icons-material";
import { services } from "../../data/company";

export default function Services({ onNavigate }) {
  const serviceIcons = {
    software: <TerminalIcon sx={{ fontSize: 22, color: "#0077b6" }} />,
    edms: <FolderIcon sx={{ fontSize: 22, color: "#0077b6" }} />,
    infrastructure: <RouterIcon sx={{ fontSize: 22, color: "#0077b6" }} />,
    cctv: <CctvIcon sx={{ fontSize: 22, color: "#0077b6" }} />,
    cyber: <CyberIcon sx={{ fontSize: 22, color: "#0077b6" }} />,
    training: <TrainingIcon sx={{ fontSize: 22, color: "#0077b6" }} />,
    archive: <ArchiveIcon sx={{ fontSize: 22, color: "#0077b6" }} />,
  };

  const handleNav = (e, target) => {
    e.preventDefault();
    if (onNavigate) onNavigate(target);
  };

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
            OUR WORK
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
            Innovative Solutions for a Digital Era
          </Typography>
          <Typography variant="body2" sx={{ color: "#64748b", fontSize: "0.9rem", maxWidth: 580, lineHeight: 1.7 }}>
            We bridge the gap between complex technological challenges and streamlined business operations with our expert-led services.
          </Typography>
        </Container>
      </Box>

      {/* ═══ 6-SERVICE CARDS GRID ═══ */}
      <Box sx={{ py: { xs: 5, md: 7 } }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" },
              gap: 4,
            }}
          >
            {services.map((svc) => (
              <Card
                key={svc.id}
                variant="outlined"
                sx={{
                  borderColor: "#f1f5f9",
                  borderRadius: "12px",
                  p: 4,
                  display: "flex",
                  flexDirection: "column",
                  minHeight: 260,
                  transition: "all 0.25s ease",
                  "&:hover": {
                    borderColor: "rgba(0, 119, 182, 0.25)",
                    boxShadow: "0 12px 28px rgba(0, 119, 182, 0.08)",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                {/* Image or Icon */}
                {svc.image ? (
                  <Box
                    component="img"
                    src={svc.image}
                    alt={svc.title}
                    sx={{
                      width: "100%",
                      height: 140,
                      objectFit: "cover",
                      borderRadius: "8px",
                      mb: 2.5,
                    }}
                  />
                ) : (
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      bgcolor: "#f0f8ff",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 2.5,
                    }}
                  >
                    {serviceIcons[svc.iconId]}
                  </Box>
                )}

                {/* Title */}
                <Typography variant="h6" sx={{ fontWeight: 800, color: "#0b132b", fontSize: "1.05rem", mb: 1, lineHeight: 1.35 }}>
                  {svc.title}
                </Typography>

                {/* Description */}
                <Typography variant="body2" sx={{ color: "#64748b", fontSize: "0.825rem", lineHeight: 1.65, flexGrow: 1 }}>
                  {svc.description}
                </Typography>

                {/* Bottom link button */}
                <Box sx={{ mt: 3, pt: 2, borderTop: "1px solid #f8fafc" }}>
                  <Button
                    onClick={(e) => handleNav(e, svc.targetPage)}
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
                    {svc.linkLabel}
                  </Button>
                </Box>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ═══ CTA BANNER CARD (Distinct gradient floating card) ═══ */}
      <Container maxWidth="lg" sx={{ pb: { xs: 6, md: 8 } }}>
        <Box
          sx={{
            background: "linear-gradient(135deg, #0a192f 0%, #003554 50%, #0077b6 100%)",
            borderRadius: "16px",
            p: { xs: 4, md: 5 },
            boxShadow: "0 12px 32px rgba(0, 119, 182, 0.18)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            color: "#ffffff",
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: 4,
          }}
        >
          <Box sx={{ flex: { md: "0 0 60%" }, width: "100%", display: "flex", flexDirection: "column", gap: 1 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, fontSize: { xs: "1.25rem", md: "1.6rem" }, color: "#ffffff", lineHeight: 1.3, maxWidth: 520 }}>
              Ready to transform your technical infrastructure?
            </Typography>
            <Typography variant="body2" sx={{ color: "rgba(255, 255, 255, 0.75)", fontSize: "0.85rem", lineHeight: 1.6, maxWidth: 460 }}>
              Join hundreds of forward-thinking enterprises that trust Niveks Technologies for their mission-critical digital systems.
            </Typography>
          </Box>

          <Box sx={{ flex: { md: "0 0 35%" }, width: "100%", display: "flex", gap: 2, flexWrap: "wrap", justifyContent: { xs: "flex-start", md: "flex-end" } }}>
            <Button
              variant="contained"
              onClick={(e) => handleNav(e, "#contact")}
              sx={{
                backgroundColor: "#ffffff",
                "&:hover": { backgroundColor: "#f0f8ff" },
                color: "#0077b6",
                fontSize: "0.85rem",
                fontWeight: 700,
                px: 3,
                py: 1.2,
                borderRadius: "6px",
                boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
                textTransform: "none",
                whiteSpace: "nowrap",
              }}
            >
              Start Your Project
            </Button>
            <Button
              variant="outlined"
              component="a"
              href="/niveks-company-profile.pdf"
              download="Niveks-Technologies-Company-Profile.pdf"
              sx={{
                borderColor: "rgba(255,255,255,0.4)",
                color: "#ffffff",
                fontWeight: 700,
                px: 2.5,
                py: 1.2,
                borderRadius: "6px",
                fontSize: "0.85rem",
                textTransform: "none",
                whiteSpace: "nowrap",
                "&:hover": { borderColor: "#ffffff", backgroundColor: "rgba(255,255,255,0.1)" },
              }}
            >
              Download Brochure
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
