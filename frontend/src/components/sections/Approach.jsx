import { Box, Container, Typography, Card } from "@mui/material";
import { approachSteps } from "../../data/company";

export default function Approach() {
  return (
    <Box sx={{ width: "100%", bgcolor: "#ffffff", color: "#0b132b" }}>
      {/* ═══ PAGE HEADER ═══ */}
      <Box sx={{ pt: { xs: 8, md: 10 }, pb: { xs: 6, md: 8 }, borderBottom: "1px solid #f1f5f9" }}>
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
            HOW WE WORK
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
              maxWidth: 640,
            }}
          >
            Engineering solutions for tomorrow's challenges.
          </Typography>
          <Typography variant="body2" sx={{ color: "#64748b", fontSize: "0.9rem", maxWidth: 580, lineHeight: 1.7 }}>
            A showcase of how we systematically approach complex software engineering, infrastructure transformations, and digital innovations.
          </Typography>
        </Container>
      </Box>

      {/* ═══ PROCESS STEPS GRID ═══ */}
      <Box sx={{ py: { xs: 8, md: 10 } }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" },
              gap: 4,
            }}
          >
            {approachSteps.map((step) => (
              <Card
                key={step.step}
                variant="outlined"
                sx={{
                  borderColor: "#f1f5f9",
                  borderRadius: "12px",
                  p: 3.5,
                  display: "flex",
                  flexDirection: "column",
                  minHeight: 200,
                  transition: "all 0.25s ease",
                  "&:hover": {
                    borderColor: "rgba(0, 119, 182, 0.25)",
                    boxShadow: "0 12px 28px rgba(0, 119, 182, 0.08)",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                {/* Step number */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2.5 }}>
                  <Typography sx={{ fontSize: "1.5rem", fontWeight: 800, color: "rgba(0, 119, 182, 0.25)", lineHeight: 1 }}>
                    {step.step}
                  </Typography>
                  <Box sx={{ flexGrow: 1, height: 1, bgcolor: "#f1f5f9" }} />
                </Box>

                <Typography variant="h6" sx={{ fontWeight: 800, color: "#0b132b", fontSize: "0.95rem", mb: 1, lineHeight: 1.35 }}>
                  {step.title}
                </Typography>

                <Typography variant="body2" sx={{ color: "#64748b", fontSize: "0.8rem", lineHeight: 1.65 }}>
                  {step.description}
                </Typography>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ═══ METHODOLOGY SECTION (Side-by-side flex layout) ═══ */}
      <Box sx={{ py: { xs: 8, md: 10 }, bgcolor: "#f8f9fa", borderTop: "1px solid #f1f5f9" }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "center",
              justifyContent: "space-between",
              gap: 6,
            }}
          >
            <Box sx={{ flex: { md: "0 0 45%" }, width: "100%", display: "flex", flexDirection: "column", gap: 2.5 }}>
              <Typography
                sx={{
                  fontSize: "0.65rem",
                  fontWeight: 800,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#0077b6",
                }}
              >
                WHY OUR PROCESS WORKS
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: "1.5rem", md: "1.75rem" }, fontWeight: 800, color: "#0b132b", lineHeight: 1.25 }}>
                Structured delivery, measurable outcomes.
              </Typography>
              <Typography variant="body2" sx={{ color: "#64748b", fontSize: "0.875rem", lineHeight: 1.7 }}>
                Our methodology combines agile flexibility with the rigor of structured engineering. Every project phase is documented, reviewed, and signed off before moving forward — ensuring zero surprises at launch.
              </Typography>
            </Box>

            <Box sx={{ flex: { md: "0 0 50%" }, width: "100%" }}>
              <Box
                sx={{
                  height: { xs: 240, md: 300 },
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow: "0 16px 32px rgba(11, 19, 43, 0.08)",
                }}
              >
                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80"
                  alt="Niveks Technologies development methodology"
                  sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
