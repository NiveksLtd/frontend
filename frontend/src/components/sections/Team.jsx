import { Box, Container, Typography, Card } from "@mui/material";

const teamMembers = [
  {
    name: "Kevin Osallah",
    role: "FOUNDER & CHIEF EXECUTIVE OFFICER",
    description:
      "Provides strategic leadership and overall direction for the company, driving growth, innovation, and client relationships across East Africa and beyond.",
    initials: "KO",
    color: "#0077b6",
    photo: "/kevin-osallah.jpg",
  },
  {
    name: "Eddie Chege",
    role: "CHIEF TECHNOLOGY OFFICER",
    description:
      "Oversees technology strategy, software development, system architecture, and the delivery of all technical solutions.",
    initials: "EC",
    color: "#00b4d8",
  },
  {
    name: "John Njenga",
    role: "CHIEF OPERATIONS OFFICER",
    description:
      "Manages day-to-day operations, project delivery, quality assurance, and ensures operational efficiency across all service lines.",
    initials: "JN",
    color: "#0d6a8a",
  },
];

const cultureValues = [
  {
    title: "Continuous Learning",
    description: "Every Friday is 'Innovation Day'. Dedicated to exploring new frameworks and technologies.",
  },
  {
    title: "Radical Collaboration",
    description: "Ideas don't have borders. Designers pair with engineers, and architects consult with data analysts.",
  },
  {
    title: "Precision Matters",
    description: "Every character, every certified decision is a work of art. We value quality over speed, and integrity over convenience.",
  },
];

export default function Team() {
  return (
    <Box sx={{ width: "100%", bgcolor: "#ffffff", color: "#0b132b" }}>
      {/* ═══ TEAM HEADER ═══ */}
      <Box sx={{ py: { xs: 8, md: 10 }, borderBottom: "1px solid #f1f5f9" }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 6 }}>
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
              THE ARCHITECTS OF INNOVATION
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "1.5rem", md: "2rem" },
                fontWeight: 800,
                color: "#0b132b",
                mb: 1,
              }}
            >
              The Architects of Innovation
            </Typography>
            <Typography variant="body2" sx={{ color: "#94a3b8", fontSize: "0.85rem", maxWidth: 460, mx: "auto" }}>
              A diverse collective of thinkers, designers, and engineers dedicated to solving the world's most difficult technical puzzles.
            </Typography>
          </Box>

          {/* Team grid */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
              gap: 4,
            }}
          >
            {teamMembers.map((member) => (
              <Card
                key={member.name}
                variant="outlined"
                sx={{
                  bgcolor: "#ffffff",
                  borderColor: "#f1f5f9",
                  borderRadius: "16px",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    boxShadow: "0 16px 32px rgba(11, 19, 43, 0.08)",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                {/* Photo or Initials area */}
                <Box
                  sx={{
                    height: 220,
                    bgcolor: member.photo ? "transparent" : "linear-gradient(135deg, #f8f9fa 0%, #f0f8ff 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {member.photo ? (
                    <Box
                      component="img"
                      src={member.photo}
                      alt={member.name}
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "center top",
                      }}
                    />
                  ) : (
                    <Box
                      sx={{
                        width: 84,
                        height: 84,
                        borderRadius: "50%",
                        border: "4px solid",
                        borderColor: `${member.color}40`,
                        bgcolor: `${member.color}15`,
                        color: member.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1.75rem",
                        fontWeight: 800,
                        boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
                        zIndex: 1,
                      }}
                    >
                      {member.initials}
                    </Box>
                  )}
                </Box>

                {/* Info */}
                <Box sx={{ p: 3, display: "flex", flexDirection: "column", gap: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: "#0b132b", fontSize: "1rem", lineHeight: 1.3 }}>
                    {member.name}
                  </Typography>
                  <Box
                    sx={{
                      fontSize: "0.65rem",
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      px: 1.25,
                      py: 0.4,
                      borderRadius: "4px",
                      alignSelf: "flex-start",
                      color: member.color,
                      bgcolor: `${member.color}10`,
                    }}
                  >
                    {member.role}
                  </Box>
                  <Typography variant="body2" sx={{ color: "#64748b", fontSize: "0.8rem", lineHeight: 1.6, mt: 0.5 }}>
                    {member.description}
                  </Typography>
                </Box>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ═══ CULTURE SECTION ═══ */}
      <Box sx={{ bgcolor: "#050a18", color: "#ffffff", py: { xs: 8, md: 10 } }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "center",
              gap: 6,
            }}
          >
            {/* Left: Culture values list (52% width) */}
            <Box sx={{ flex: { md: "0 0 52%" }, width: "100%" }}>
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
                OUR CULTURE
              </Typography>
              <Typography variant="h3" sx={{ fontSize: { xs: "1.5rem", md: "1.75rem" }, fontWeight: 800, color: "#ffffff", mb: 4 }}>
                Our Culture: Engineering Excellence
              </Typography>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                {cultureValues.map((item, idx) => (
                  <Box key={idx} sx={{ display: "flex", gap: 2.5, alignItems: "flex-start" }}>
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        bgcolor: "rgba(0, 119, 182, 0.2)",
                        color: "#00b4d8",
                        borderRadius: "6px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.75rem",
                        fontWeight: 800,
                        flexShrink: 0,
                      }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#ffffff", fontSize: "0.95rem", mb: 0.5 }}>
                        {item.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: "rgba(255, 255, 255, 0.55)", fontSize: "0.8rem", lineHeight: 1.6 }}>
                        {item.description}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Right: Office image (42% width) */}
            <Box sx={{ flex: { md: "0 0 42%" }, width: "100%" }}>
              <Box
                sx={{
                  height: { xs: 260, md: 340 },
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
                }}
              >
                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                  alt="Niveks Technologies team collaboration"
                  sx={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.85 }}
                />
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
