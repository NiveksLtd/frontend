import { Box, Container, Typography, Card } from "@mui/material";
import {
  Visibility as VisibilityIcon,
  RocketLaunch as RocketIcon,
  Lightbulb as LightbulbIcon,
  Shield as ShieldIcon,
  Star as StarIcon,
  Groups as GroupsIcon,
  SupportAgent as SupportAgentIcon,
} from "@mui/icons-material";
import { mission, vision, coreValues, companyOverview, team } from "../../data/company";

const founder = team.find((m) => m.name === "Kevin Osallah") || {
  name: "Kevin Osallah",
  role: "FOUNDER & CHIEF EXECUTIVE OFFICER",
  description:
    "A visionary entrepreneur and technology leader, Kevin founded Niveks Technologies Ltd with a mission to bridge the gap between complex technology and real business outcomes across East Africa. He provides strategic direction, drives client relationships, and leads the company's innovation agenda.",
  photo: "/kevin-osallah.jpg",
};

const companyStats = [
  { value: "4+", label: "Years Experience" },
  { value: "50+", label: "Projects Delivered" },
  { value: "10+", label: "Global Partners" },
];

const founderStats = [
  { value: "4+", label: "Years in Business" },
  { value: "50+", label: "Projects Delivered" },
  { value: "10+", label: "Key Partners" },
];

export default function Overview() {
  const iconMap = {
    integrity: <ShieldIcon sx={{ fontSize: 20, color: "#0077b6" }} />,
    innovation: <LightbulbIcon sx={{ fontSize: 20, color: "#0077b6" }} />,
    excellence: <StarIcon sx={{ fontSize: 20, color: "#0077b6" }} />,
    collaboration: <GroupsIcon sx={{ fontSize: 20, color: "#0077b6" }} />,
    customerFocus: <SupportAgentIcon sx={{ fontSize: 20, color: "#0077b6" }} />,
  };

  return (
    <Box sx={{ width: "100%", bgcolor: "#ffffff", color: "#0b132b" }}>
      {/* ═══ STORY & COMPANY OVERVIEW ═══ */}
      <Box sx={{ py: { xs: 5, md: 7 }, borderBottom: "1px solid #f1f5f9" }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "center",
              justifyContent: "space-between",
              gap: { xs: 5, md: 8 },
            }}
          >
            {/* Left Column: Official Company Overview Text */}
            <Box sx={{ flex: { md: "0 0 54%" }, width: "100%" }}>
              <Typography
                sx={{
                  fontSize: "0.65rem",
                  fontWeight: 800,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#0077b6",
                  mb: 1.5,
                }}
              >
                ABOUT NIVEKS TECHNOLOGIES
              </Typography>
              <Typography
                variant="h1"
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: { xs: "1.75rem", md: "2.25rem" },
                  fontWeight: 800,
                  color: "#0b132b",
                  lineHeight: 1.25,
                  mb: 2.5,
                }}
              >
                Defining the Next Era of Technical Excellence.
              </Typography>

              {/* Render Company Overview Paragraphs */}
              {companyOverview.map((paragraph, idx) => (
                <Typography key={idx} variant="body2" sx={{ color: "#64748b", fontSize: "0.875rem", lineHeight: 1.75, mb: 2 }}>
                  {paragraph}
                </Typography>
              ))}

              {/* Stats row */}
              <Box sx={{ display: "flex", gap: 5, pt: 2, mt: 1, borderTop: "1px solid #f1f5f9" }}>
                {companyStats.map((stat) => (
                  <Box key={stat.label} sx={{ display: "flex", flexDirection: "column" }}>
                    <Typography sx={{ fontSize: "1.5rem", fontWeight: 800, color: "#0b132b", lineHeight: 1 }}>
                      {stat.value}
                    </Typography>
                    <Typography sx={{ fontSize: "0.65rem", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em", mt: 0.5 }}>
                      {stat.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Right Column: Office Image */}
            <Box sx={{ flex: { md: "0 0 40%" }, width: "100%" }}>
              <Box
                sx={{
                  height: { xs: 280, md: 400 },
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow: "0 16px 32px rgba(11, 19, 43, 0.08)",
                  border: "1px solid #f1f5f9",
                }}
              >
                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                  alt="Niveks Technologies office"
                  sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ═══ FOUNDER SHOWCASE SECTION (Side-by-side photo & bio) ═══ */}
      <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: "#f8f9fa", borderBottom: "1px solid #f1f5f9" }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 4 }}>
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
              EXECUTIVE LEADERSHIP
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: "1.5rem", md: "1.85rem" }, fontWeight: 800, color: "#0b132b" }}>
              Meet Our Founder
            </Typography>
          </Box>

          <Card
            variant="outlined"
            sx={{
              maxWidth: 960,
              mx: "auto",
              borderRadius: "20px",
              overflow: "hidden",
              bgcolor: "#ffffff",
              borderColor: "#e2e8f0",
              boxShadow: "0 20px 50px rgba(0, 119, 182, 0.08)",
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
            }}
          >
            {/* Left: Founder Photo */}
            <Box
              sx={{
                flex: { md: "0 0 42%" },
                width: "100%",
                minHeight: { xs: 320, md: 440 },
                position: "relative",
                overflow: "hidden",
              }}
            >
              <Box
                component="img"
                src={founder.photo}
                alt={`${founder.name} — ${founder.role}`}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center top",
                  display: "block",
                }}
              />
              {/* Overlay gradient */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "40%",
                  background: "linear-gradient(to top, rgba(5,10,24,0.6) 0%, transparent 100%)",
                }}
              />
            </Box>

            {/* Right: Founder Details */}
            <Box
              sx={{
                flex: 1,
                p: { xs: 4, md: 6 },
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 2.5,
              }}
            >
              <Box
                sx={{
                  display: "inline-block",
                  fontSize: "0.65rem",
                  fontWeight: 800,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#0077b6",
                  bgcolor: "#e8f4fd",
                  px: 1.5,
                  py: 0.6,
                  borderRadius: "6px",
                  alignSelf: "flex-start",
                }}
              >
                FOUNDER & CHIEF EXECUTIVE OFFICER
              </Box>

              <Typography
                variant="h3"
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 800,
                  fontSize: { xs: "1.75rem", md: "2.1rem" },
                  color: "#0b132b",
                  lineHeight: 1.2,
                  letterSpacing: "-0.01em",
                }}
              >
                {founder.name}
              </Typography>

              {/* Accent divider */}
              <Box
                sx={{
                  width: 48,
                  height: 3,
                  background: "linear-gradient(90deg, #0077b6, #00b4d8)",
                  borderRadius: 4,
                }}
              />

              <Typography
                variant="body2"
                sx={{
                  color: "#4a5568",
                  fontSize: "0.9rem",
                  lineHeight: 1.8,
                }}
              >
                {founder.description}
              </Typography>

              {/* Stats row */}
              <Box
                sx={{
                  display: "flex",
                  gap: 4,
                  mt: 1,
                  pt: 3,
                  borderTop: "1px solid #f1f5f9",
                  flexWrap: "wrap",
                }}
              >
                {founderStats.map((stat) => (
                  <Box key={stat.label}>
                    <Typography
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 800,
                        fontSize: "1.35rem",
                        color: "#0077b6",
                        lineHeight: 1,
                      }}
                    >
                      {stat.value}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.65rem",
                        fontWeight: 700,
                        color: "#94a3b8",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        mt: 0.5,
                      }}
                    >
                      {stat.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Card>
        </Container>
      </Box>

      {/* ═══ NORTH STAR: MISSION & VISION ═══ */}
      <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: "#ffffff", borderBottom: "1px solid #f1f5f9" }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography variant="h2" sx={{ fontSize: { xs: "1.5rem", md: "1.75rem" }, fontWeight: 800, color: "#0b132b" }}>
              Our North Star
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: 4,
            }}
          >
            {/* Mission & Vision (60% width) */}
            <Box sx={{ flex: { md: "0 0 58%" }, display: "flex", flexDirection: "column", gap: 4 }}>
              <Box sx={{ display: "flex", gap: 2.5, alignItems: "flex-start" }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    bgcolor: "#f0f8ff",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    mt: 0.5,
                  }}
                >
                  <RocketIcon sx={{ fontSize: 20, color: "#0077b6" }} />
                </Box>
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#0b132b", fontSize: "1rem", mb: 0.75 }}>
                    Our Mission
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#64748b", fontSize: "0.875rem", lineHeight: 1.7 }}>
                    {mission}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: "flex", gap: 2.5, alignItems: "flex-start" }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    bgcolor: "#f0f8ff",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    mt: 0.5,
                  }}
                >
                  <VisibilityIcon sx={{ fontSize: 20, color: "#0077b6" }} />
                </Box>
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#0b132b", fontSize: "1rem", mb: 0.75 }}>
                    Our Vision
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#64748b", fontSize: "0.875rem", lineHeight: 1.7 }}>
                    {vision}
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Integrity card (38% width) */}
            <Box sx={{ flex: { md: "0 0 38%" } }}>
              <Card
                sx={{
                  bgcolor: "#050a18",
                  color: "#ffffff",
                  p: 4,
                  borderRadius: "16px",
                  boxShadow: "0 16px 32px rgba(5,10,24,0.15)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 3,
                  height: "100%",
                }}
              >
                <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                  <Typography
                    sx={{
                      fontSize: "0.65rem",
                      fontWeight: 800,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "#0077b6",
                    }}
                  >
                    CORE PRINCIPLE
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: "#ffffff", fontSize: "1.25rem", lineHeight: 1.3 }}>
                    Integrity Driven
                  </Typography>
                  <Typography variant="body2" sx={{ color: "rgba(255, 255, 255, 0.65)", fontSize: "0.85rem", lineHeight: 1.6 }}>
                    80% Client Retention Rate over the last decade. Our commitment to transparent engineering is at the bedrock of our success.
                  </Typography>
                </Box>
                <Box sx={{ width: 48, height: 4, bgcolor: "#0077b6", borderRadius: 2 }} />
              </Card>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ═══ CORE VALUES SECTION ═══ */}
      <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: "#f8f9fa", borderBottom: "1px solid #f1f5f9" }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography variant="h2" sx={{ fontSize: { xs: "1.5rem", md: "1.75rem" }, fontWeight: 800, color: "#0b132b", mb: 1 }}>
              Our Core Values
            </Typography>
            <Typography variant="body2" sx={{ color: "#94a3b8", fontSize: "0.85rem", maxWidth: 420, mx: "auto" }}>
              The principles that define how we work with every client, every day.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(5, 1fr)" },
              gap: 2.5,
            }}
          >
            {coreValues.map((val) => (
              <Card
                key={val.title}
                variant="outlined"
                sx={{
                  bgcolor: "#ffffff",
                  borderColor: "#f1f5f9",
                  borderRadius: "12px",
                  p: 3,
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.5,
                  transition: "all 0.25s ease",
                  "&:hover": {
                    borderColor: "rgba(0, 119, 182, 0.2)",
                    boxShadow: "0 8px 20px rgba(0, 119, 182, 0.06)",
                  },
                }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    bgcolor: "#f0f8ff",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {iconMap[val.iconId]}
                </Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#0b132b", fontSize: "0.95rem" }}>
                  {val.title}
                </Typography>
                <Typography variant="body2" sx={{ color: "#64748b", fontSize: "0.8rem", lineHeight: 1.6 }}>
                  {val.description}
                </Typography>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
