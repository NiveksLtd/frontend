import { Box, Container, Typography, Grid, Card } from "@mui/material";
import { team } from "../../data/company";

// Culture values from reference image
const cultureValues = [
  {
    iconId: "collaborate",
    title: "Continuous Learning",
    description: "Every Friday is 'Innovation Day'. Dedicated to exploring new frameworks and technologies.",
  },
  {
    iconId: "radical",
    title: "Radical Collaboration",
    description: "Ideas don't have borders. Designers pair with engineers, and architects consult with data analysts.",
  },
  {
    iconId: "precision",
    title: "Precision Matters",
    description: "Every character, every certified decision is a work of art. We value quality over speed, and integrity over convenience.",
  },
];

export default function Team() {
  return (
    <Box className="w-full bg-white text-[#0b132b]">
      {/* ═══ TEAM HEADER ═══ */}
      <Box className="py-14 border-b border-slate-100">
        <Container maxWidth="lg" className="px-4">
          <Box className="text-center mb-12">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0077b6]">
              THE ARCHITECTS OF INNOVATION
            </span>
            <Typography
              variant="h2"
              className="text-2xl md:text-3xl font-extrabold text-[#0b132b] mt-3 mb-2"
            >
              The Architects of Innovation
            </Typography>
            <Typography variant="body2" className="text-xs text-slate-400 max-w-sm mx-auto">
              A diverse collective of thinkers, designers, and engineers dedicated to solving the world's most difficult technical puzzles.
            </Typography>
          </Box>

          {/* Team grid with photos */}
          <Grid container spacing={4}>
            {team.map((member) => (
              <Grid item xs={12} sm={6} md={4} key={member.name} className="flex">
                <Card className="bg-white border border-slate-100 hover:shadow-xl transition-all shadow-sm overflow-hidden rounded-xl w-full">
                  {/* Photo area */}
                  <Box className="h-52 bg-gradient-to-br from-slate-100 to-[#f0f8ff] flex items-center justify-center relative overflow-hidden">
                    <Box
                      className="w-24 h-24 rounded-full border-4 flex items-center justify-center text-3xl font-extrabold shadow-lg"
                      style={{
                        backgroundColor: `${member.color}15`,
                        borderColor: `${member.color}40`,
                        color: member.color,
                      }}
                    >
                      {member.initials}
                    </Box>
                    {/* Decorative background dots */}
                    <Box
                      className="absolute inset-0 opacity-10 pointer-events-none"
                      sx={{
                        backgroundImage: "radial-gradient(#0077b6 1px, transparent 1px)",
                        backgroundSize: "16px 16px",
                      }}
                    />
                  </Box>

                  {/* Info */}
                  <Box className="p-5 flex flex-col gap-2">
                    <Typography variant="h6" className="font-extrabold text-[#0b132b] text-sm md:text-base leading-snug">
                      {member.name}
                    </Typography>
                    <span
                      className="text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded self-start"
                      style={{
                        color: member.color,
                        backgroundColor: `${member.color}10`,
                      }}
                    >
                      {member.role}
                    </span>
                    <Typography variant="body2" className="text-slate-500 text-xs leading-relaxed mt-1">
                      {member.description}
                    </Typography>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ═══ CULTURE SECTION ═══ */}
      <Box className="bg-[#050a18] text-white py-14">
        <Container maxWidth="lg" className="px-4">
          <Grid container spacing={6} className="items-start">
            {/* Left: Culture values list */}
            <Grid item xs={12} md={6}>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0077b6]">
                OUR CULTURE
              </span>
              <Typography variant="h3" className="text-xl md:text-2xl font-extrabold text-white mt-3 mb-8">
                Our Culture: Engineering Excellence
              </Typography>

              <Box className="flex flex-col gap-6">
                {cultureValues.map((item, idx) => (
                  <Box key={idx} className="flex gap-4 items-start">
                    <Box className="w-8 h-8 bg-[#0077b6]/20 text-[#0077b6] rounded-md flex items-center justify-center text-xs font-extrabold shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" className="font-extrabold text-white text-sm mb-1">
                        {item.title}
                      </Typography>
                      <Typography variant="body2" className="text-white/50 text-xs leading-relaxed">
                        {item.description}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Grid>

            {/* Right: Office image */}
            <Grid item xs={12} md={6}>
              <Box className="h-72 md:h-full min-h-[300px] rounded-xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                  alt="Niveks Technologies team collaboration"
                  className="w-full h-full object-cover opacity-80"
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
