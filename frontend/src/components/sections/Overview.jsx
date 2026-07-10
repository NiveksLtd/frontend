import { Box, Container, Typography, Grid, Card, CardContent } from "@mui/material";
import {
  Visibility as VisibilityIcon,
  RocketLaunch as RocketIcon,
  Lightbulb as LightbulbIcon,
  TaskAlt as TaskAltIcon,
  TrendingUp as TrendingUpIcon,
  IntegrationInstructions as IntegrationIcon,
} from "@mui/icons-material";
import { company, mission, vision, coreValues } from "../../data/company";

// Inline company stats matching the design reference
const stats = [
  { value: "4+", label: "Years experience" },
  { value: "50+", label: "Projects delivered" },
  { value: "10+", label: "Global partners" },
];

export default function Overview() {
  const iconMap = {
    transparency: <VisibilityIcon sx={{ fontSize: 20, color: "#0077b6" }} />,
    innovation: <LightbulbIcon sx={{ fontSize: 20, color: "#0077b6" }} />,
    commitment: <TaskAltIcon sx={{ fontSize: 20, color: "#0077b6" }} />,
    impact: <TrendingUpIcon sx={{ fontSize: 20, color: "#0077b6" }} />,
  };

  return (
    <Box className="w-full bg-white text-[#0b132b]">
      {/* ═══ STORY SECTION ═══ */}
      <Box className="py-14 border-b border-slate-100">
        <Container maxWidth="lg" className="px-4">
          <Grid container spacing={8} className="items-center">
            {/* Left: Text content */}
            <Grid item xs={12} md={6} className="flex flex-col gap-5">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0077b6]">
                ABOUT NIVEKS TECHNOLOGIES
              </span>
              <Typography
                variant="h1"
                className="text-2xl md:text-4xl font-extrabold text-[#0b132b] leading-tight"
                sx={{ fontFamily: "'Poppins', sans-serif" }}
              >
                Defining the Next Era of Technical Excellence.
              </Typography>
              <Typography variant="body2" className="text-xs md:text-sm text-slate-500 leading-relaxed">
                Founded on the principle of relentless curiosity, Niveks Technologies began as a boutique engineering firm. Today, we are a global powerhouse of innovative solutions, bridging the gap between complex architectural challenges and elegant, high-performance software.
              </Typography>

              {/* Stats row */}
              <Box className="flex gap-8 mt-3 pt-5 border-t border-slate-100">
                {stats.map((stat) => (
                  <Box key={stat.label} className="flex flex-col">
                    <span className="text-2xl font-extrabold text-[#0b132b] leading-none">{stat.value}</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">{stat.label}</span>
                  </Box>
                ))}
              </Box>
            </Grid>

            {/* Right: Image */}
            <Grid item xs={12} md={6}>
              <Box className="h-72 md:h-80 rounded-xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                  alt="Niveks Technologies team office"
                  className="w-full h-full object-cover"
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ═══ NORTH STAR: MISSION & VISION ═══ */}
      <Box className="py-14 bg-white border-b border-slate-100">
        <Container maxWidth="lg" className="px-4">
          <Box className="text-center mb-10">
            <Typography variant="h2" className="text-xl md:text-2xl font-extrabold text-[#0b132b] mb-2">
              Our North Star
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {/* Mission */}
            <Grid item xs={12} md={7}>
              <Box className="flex flex-col gap-8">
                <Box className="flex gap-4 items-start">
                  <Box className="w-9 h-9 bg-[#f0f8ff] rounded-md flex items-center justify-center shrink-0 mt-0.5">
                    <RocketIcon sx={{ fontSize: 18, color: "#0077b6" }} />
                  </Box>
                  <Box>
                    <Typography variant="subtitle1" className="font-extrabold text-[#0b132b] text-base mb-2">
                      Our Mission
                    </Typography>
                    <Typography variant="body2" className="text-slate-500 text-xs md:text-sm leading-relaxed">
                      {mission}
                    </Typography>
                  </Box>
                </Box>

                <Box className="flex gap-4 items-start">
                  <Box className="w-9 h-9 bg-[#f0f8ff] rounded-md flex items-center justify-center shrink-0 mt-0.5">
                    <VisibilityIcon sx={{ fontSize: 18, color: "#0077b6" }} />
                  </Box>
                  <Box>
                    <Typography variant="subtitle1" className="font-extrabold text-[#0b132b] text-base mb-2">
                      Our Vision
                    </Typography>
                    <Typography variant="body2" className="text-slate-500 text-xs md:text-sm leading-relaxed">
                      {vision}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>

            {/* Integrity card matching design reference */}
            <Grid item xs={12} md={5}>
              <Card className="bg-[#050a18] text-white p-7 rounded-xl shadow-xl flex flex-col gap-4 h-full justify-between">
                <Box className="flex flex-col gap-3">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0077b6]">
                    CORE PRINCIPLE
                  </span>
                  <Typography variant="h5" className="font-extrabold text-white text-lg leading-tight">
                    Integrity Driven
                  </Typography>
                  <Typography variant="body2" className="text-white/60 text-xs leading-relaxed">
                    80% Client Retention Rate over the last decade. Our commitment to transparent engineering is at the bedrock of our success.
                  </Typography>
                </Box>
                <Box className="w-12 h-1 bg-[#0077b6] rounded-full" />
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ═══ CORE VALUES SECTION ═══ */}
      <Box className="py-14 bg-[#f8f9fa] border-b border-slate-100">
        <Container maxWidth="lg" className="px-4">
          <Box className="text-center mb-10">
            <Typography variant="h2" className="text-xl md:text-2xl font-extrabold text-[#0b132b] mb-2">
              Our Core Values
            </Typography>
            <Typography variant="body2" className="text-xs text-slate-400 max-w-md mx-auto">
              The principles that define how we work with every client, every day.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {coreValues.map((val) => (
              <Grid item xs={6} md={3} key={val.title} className="flex">
                <Card className="bg-white border border-slate-100 hover:border-[#0077b6]/15 hover:shadow-lg transition-all shadow-none p-6 flex flex-col gap-3 w-full rounded-lg">
                  <Box className="w-9 h-9 bg-[#f0f8ff] rounded-md flex items-center justify-center">
                    {iconMap[val.iconId]}
                  </Box>
                  <Typography variant="subtitle2" className="font-extrabold text-[#0b132b] text-sm">
                    {val.title}
                  </Typography>
                  <Typography variant="body2" className="text-slate-500 text-xs leading-relaxed">
                    {val.description}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
