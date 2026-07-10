import { Box, Container, Typography, Button, Grid, Card } from "@mui/material";
import {
  Terminal as TerminalIcon,
  FolderShared as FolderIcon,
  Router as RouterIcon,
  Videocam as CctvIcon,
  Shield as CyberIcon,
  School as TrainingIcon,
  ArrowForward as ArrowForwardIcon,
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
  };

  const handleNav = (e, target) => {
    e.preventDefault();
    if (onNavigate) onNavigate(target);
  };

  return (
    <Box className="w-full bg-white text-[#0b132b]">
      {/* ═══ PAGE HEADER ═══ */}
      <Box className="pt-14 pb-12 border-b border-slate-100">
        <Container maxWidth="lg" className="px-4">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0077b6]">
            OUR WORK
          </span>
          <Typography
            variant="h1"
            className="text-3xl md:text-4xl font-extrabold text-[#0b132b] leading-tight mt-3 mb-4 max-w-xl"
            sx={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Innovative Solutions for a Digital Era
          </Typography>
          <Typography variant="body2" className="text-sm text-slate-400 max-w-xl leading-relaxed">
            We bridge the gap between complex technological challenges and streamlined business operations with our expert-led services.
          </Typography>
        </Container>
      </Box>

      {/* ═══ 6-SERVICE CARDS GRID (3 columns) ═══ */}
      <Box className="py-14">
        <Container maxWidth="lg" className="px-4">
          <Grid container spacing={4}>
            {services.map((svc) => (
              <Grid item xs={12} sm={6} lg={4} key={svc.id} className="flex">
                <Card className="border border-slate-100 hover:border-[#0077b6]/15 hover:shadow-xl transition-all shadow-none p-8 flex flex-col w-full rounded-lg" style={{ minHeight: 260 }}>
                  {/* Icon */}
                  <Box className="w-10 h-10 bg-[#f0f8ff] rounded-md flex items-center justify-center mb-5">
                    {serviceIcons[svc.iconId]}
                  </Box>

                  {/* Title */}
                  <Typography variant="h6" className="font-extrabold text-[#0b132b] text-base mb-2 leading-snug">
                    {svc.title}
                  </Typography>

                  {/* Description */}
                  <Typography variant="body2" className="text-slate-500 text-xs leading-relaxed flex-grow">
                    {svc.description}
                  </Typography>

                  {/* Bottom link */}
                  <Box className="mt-6 pt-3 border-t border-slate-50">
                    <button
                      onClick={(e) => handleNav(e, svc.targetPage)}
                      className="text-[#0077b6] hover:text-[#00b4d8] text-xs font-bold flex items-center gap-1 transition-colors bg-transparent border-none cursor-pointer p-0"
                    >
                      {svc.linkLabel} <ArrowForwardIcon sx={{ fontSize: 12 }} />
                    </button>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ═══ DARK CTA BANNER ═══ */}
      <Box className="bg-[#050a18] text-white py-16 mt-4">
        <Container maxWidth="lg" className="px-4">
          <Grid container spacing={4} className="items-center justify-between">
            <Grid item xs={12} md={7} className="flex flex-col gap-2">
              <Typography variant="h4" className="font-bold text-xl md:text-2xl text-white leading-snug max-w-lg">
                Ready to transform your technical infrastructure?
              </Typography>
              <Typography variant="body2" className="text-white/50 text-xs md:text-sm leading-relaxed max-w-md">
                Join hundreds of forward-thinking enterprises that trust Niveks Technologies for their mission-critical digital systems.
              </Typography>
            </Grid>

            <Grid item xs={12} md={5} className="flex flex-wrap gap-3 justify-start md:justify-end">
              <Button
                variant="contained"
                onClick={(e) => handleNav(e, "#contact")}
                className="bg-[#0077b6] hover:bg-[#00b4d8] text-white text-xs font-bold px-5 py-2.5 normal-case rounded shadow-lg transition-all whitespace-nowrap"
              >
                Start Your Project
              </Button>
              <Button
                variant="outlined"
                onClick={(e) => handleNav(e, "#contact")}
                sx={{
                  borderColor: "rgba(255,255,255,0.2)",
                  color: "#fff",
                  fontWeight: 700,
                  px: 2.5,
                  py: 1,
                  borderRadius: "4px",
                  fontSize: "0.75rem",
                  textTransform: "none",
                  whiteSpace: "nowrap",
                  "&:hover": { borderColor: "#fff", backgroundColor: "rgba(255,255,255,0.06)" },
                }}
              >
                Download Brochure
              </Button>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
