import { Box, Container, Typography, Grid, Card } from "@mui/material";
import { approachSteps } from "../../data/company";

export default function Approach() {
  return (
    <Box className="w-full bg-white text-[#0b132b]">
      {/* ═══ PAGE HEADER ═══ */}
      <Box className="pt-14 pb-12 border-b border-slate-100">
        <Container maxWidth="lg" className="px-4">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0077b6]">
            HOW WE WORK
          </span>
          <Typography
            variant="h1"
            className="text-3xl md:text-4xl font-extrabold text-[#0b132b] leading-tight mt-3 mb-4 max-w-2xl"
            sx={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Engineering solutions for tomorrow's challenges.
          </Typography>
          <Typography variant="body2" className="text-sm text-slate-400 max-w-xl leading-relaxed">
            A showcase of how we systematically approach complex software engineering, infrastructure transformations, and digital innovations.
          </Typography>
        </Container>
      </Box>

      {/* ═══ PROCESS STEPS GRID ═══ */}
      <Box className="py-14">
        <Container maxWidth="lg" className="px-4">
          <Grid container spacing={4}>
            {approachSteps.map((step, index) => (
              <Grid item xs={12} sm={6} lg={3} key={step.step} className="flex">
                <Card className="border border-slate-100 hover:border-[#0077b6]/15 hover:shadow-xl transition-all shadow-none p-7 flex flex-col w-full rounded-lg" style={{ minHeight: 200 }}>
                  {/* Step number */}
                  <Box className="flex items-center gap-3 mb-5">
                    <span className="text-2xl font-extrabold text-[#0077b6]/20 leading-none">{step.step}</span>
                    <Box className="flex-grow h-px bg-slate-100" />
                  </Box>

                  <Typography variant="h6" className="font-extrabold text-[#0b132b] text-sm md:text-base mb-2 leading-snug">
                    {step.title}
                  </Typography>

                  <Typography variant="body2" className="text-slate-500 text-xs leading-relaxed">
                    {step.description}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ═══ METHODOLOGY SECTION ═══ */}
      <Box className="py-14 bg-[#f8f9fa] border-t border-slate-100">
        <Container maxWidth="lg" className="px-4">
          <Grid container spacing={6} className="items-center">
            <Grid item xs={12} md={5} className="flex flex-col gap-5">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0077b6]">
                WHY OUR PROCESS WORKS
              </span>
              <Typography variant="h2" className="text-xl md:text-2xl font-extrabold text-[#0b132b] leading-tight">
                Structured delivery, measurable outcomes.
              </Typography>
              <Typography variant="body2" className="text-xs md:text-sm text-slate-500 leading-relaxed">
                Our methodology combines agile flexibility with the rigor of structured engineering. Every project phase is documented, reviewed, and signed off before moving forward — ensuring zero surprises at launch.
              </Typography>
            </Grid>
            <Grid item xs={12} md={7}>
              <Box className="h-60 rounded-xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80"
                  alt="Niveks Technologies development methodology"
                  className="w-full h-full object-cover"
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
