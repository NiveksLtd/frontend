import { Box, Container, Typography, Button, Grid, Card } from "@mui/material";
import {
  Terminal as TerminalIcon,
  FolderShared as FolderIcon,
  Router as RouterIcon,
  ArrowForward as ArrowForwardIcon,
} from "@mui/icons-material";
import { company } from "../../data/company";

// Simulated "featured projects" data matching the layout image
const featuredProjects = [
  {
    id: 1,
    category: "SOFTWARE DEV",
    title: "Enterprise Resource Planning Portal",
    description: "A fully integrated ERP platform built for a mid-sized manufacturing company, automating inventory, HR, and finance workflows.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=80",
    tags: ["React", "Node.js", "PostgreSQL"],
  },
  {
    id: 2,
    category: "EDMS",
    title: "Document Digitization & Management",
    description: "Scanned and indexed over 500,000 physical records for a government agency, reducing retrieval time from days to seconds.",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&q=80",
    tags: ["Digitization", "OCR", "SharePoint"],
  },
  {
    id: 3,
    category: "INFRASTRUCTURE",
    title: "Secure WAN Network Rollout",
    description: "Designed and deployed a Wide Area Network spanning 12 branch offices for a financial institution in Nairobi.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
    tags: ["Cisco", "MPLS", "VPN"],
  },
];

const coreServicesHighlight = [
  {
    iconId: "software",
    title: "Software Dev",
    description:
      "Custom enterprise applications, cloud-native platforms, and intuitive mobile solutions tailored to your workflow.",
    icon: <TerminalIcon sx={{ fontSize: 22, color: "#0077b6" }} />,
  },
  {
    iconId: "cyber",
    title: "Cybersecurity",
    description:
      "Robust threat detection, vulnerability assessments, and 24/7 monitoring to protect your critical digital assets.",
    icon: <FolderIcon sx={{ fontSize: 22, color: "#0077b6" }} />,
  },
  {
    iconId: "infra",
    title: "Infrastructure",
    description:
      "Scalable network architecture, data center management, and hybrid cloud integration for seamless operations.",
    icon: <RouterIcon sx={{ fontSize: 22, color: "#0077b6" }} />,
  },
];

export default function Hero({ onNavigate }) {
  const handleNav = (e, target) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <Box className="w-full bg-white text-[#0b132b]">
      {/* ═══ HERO SECTION ═══ */}
      <Box className="border-b border-slate-100 pt-20 pb-0 overflow-hidden">
        <Container maxWidth="lg" className="px-4">
          <Grid container spacing={0} className="items-stretch min-h-[480px]">
            {/* Left: Text */}
            <Grid item xs={12} md={5} className="flex flex-col justify-center gap-5 pb-12 pt-8">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0077b6]">
                NEXT-GEN ICT SOLUTIONS
              </span>
              <Typography
                component="h1"
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 800,
                  fontSize: { xs: "1.85rem", md: "2.15rem" },
                  lineHeight: 1.15,
                  color: "#0a0a0a",
                  letterSpacing: "-0.01em",
                }}
              >
                Empowering Your Business Through{" "}
                <Box component="span" sx={{ color: "#0d7ea6" }}>Innovative ICT Solutions</Box>
              </Typography>
              <Typography
                sx={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.95rem",
                  color: "#4a5568",
                  lineHeight: 1.65,
                  maxWidth: 380,
                }}
              >
                We bridge the gap between complex technology and business growth, delivering scalable infrastructure and secure software for modern enterprises.
              </Typography>
              <Box className="flex items-center gap-3 mt-2">
                <Button
                  variant="contained"
                  onClick={(e) => handleNav(e, "#services")}
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 15 }} />}
                  sx={{
                    backgroundColor: "#0d6a8a",
                    "&:hover": { backgroundColor: "#0a5570" },
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    textTransform: "none",
                    px: 3,
                    py: 1.3,
                    borderRadius: "8px",
                    boxShadow: "0 4px 14px rgba(13,106,138,0.35)",
                    letterSpacing: "0.01em",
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
                    fontSize: "0.85rem",
                    textTransform: "none",
                    px: 3,
                    py: 1.3,
                    borderRadius: "8px",
                    "&:hover": { borderColor: "#0d7ea6", color: "#0d7ea6", backgroundColor: "transparent" },
                  }}
                >
                  View Portfolio
                </Button>
              </Box>
            </Grid>

            {/* Right: Image Panel */}
            <Grid item xs={12} md={7} className="flex items-end justify-center md:justify-end relative">
              <Box className="w-full max-w-xl h-[340px] md:h-[380px] rounded-t-xl overflow-hidden relative shadow-2xl border border-slate-100 mt-6">
                <img
                  src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=900&q=80"
                  alt="Modern technology workspace at Niveks Technologies"
                  className="w-full h-full object-cover"
                />
                {/* Overlay badge */}
                <Box className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#050a18]/90 to-transparent px-6 py-5">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0077b6]">
                    INNOVATION IN EVERY LINE OF CODE
                  </span>
                  <Typography variant="body2" className="text-white/80 text-xs mt-1">
                    Empowering the Digital Workforce with Niveks
                  </Typography>
                </Box>
                {/* Small floating stats */}
                <Box className="absolute top-4 right-4 bg-white/90 backdrop-blur rounded-lg px-4 py-2.5 flex flex-col items-center shadow-lg">
                  <span className="text-xl font-extrabold text-[#0077b6] leading-none">4+</span>
                  <span className="text-[9px] font-bold text-slate-500 uppercase mt-0.5">Yrs Trust</span>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ═══ CORE SERVICES SECTION ═══ */}
      <Box className="py-16 bg-white">
        <Container maxWidth="lg" className="px-4">
          <Box className="text-center mb-10">
            <Typography variant="h2" className="text-xl md:text-2xl font-extrabold text-[#0b132b] mb-2">
              Core Services
            </Typography>
            <Typography variant="body2" className="text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
              Precision-engineered technology services designed to provide your organization with a definitive competitive advantage.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {coreServicesHighlight.map((svc, i) => (
              <Grid item xs={12} md={4} key={i} className="flex">
                <Card className="border border-slate-100 hover:border-[#0077b6]/20 hover:shadow-lg transition-all shadow-none p-7 flex flex-col gap-3 w-full rounded-lg">
                  <Box className="w-10 h-10 bg-[#f0f8ff] rounded-md flex items-center justify-center">
                    {svc.icon}
                  </Box>
                  <Typography variant="h6" className="font-extrabold text-[#0b132b] text-base">
                    {svc.title}
                  </Typography>
                  <Typography variant="body2" className="text-slate-500 text-xs leading-relaxed">
                    {svc.description}
                  </Typography>
                  <Box className="mt-auto pt-3">
                    <button
                      onClick={(e) => handleNav(e, "#services")}
                      className="text-[#0077b6] hover:text-[#00b4d8] text-xs font-bold flex items-center gap-1 transition-colors bg-transparent border-none cursor-pointer p-0"
                    >
                      Learn More <ArrowForwardIcon sx={{ fontSize: 12 }} />
                    </button>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ═══ FEATURED PROJECTS SECTION ═══ */}
      <Box className="py-16 bg-[#f8f9fa] border-t border-slate-100">
        <Container maxWidth="lg" className="px-4">
          <Box className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <Box>
              <Typography variant="h2" className="text-xl md:text-2xl font-extrabold text-[#0b132b] mb-1">
                Featured Projects
              </Typography>
              <Typography variant="body2" className="text-xs text-slate-400">
                A showcase of our recent engineering triumphs and transformational digital partnerships.
              </Typography>
            </Box>
            <Button
              variant="text"
              onClick={(e) => handleNav(e, "#clients")}
              className="text-[#0077b6] hover:text-[#00b4d8] text-xs font-bold normal-case whitespace-nowrap"
            >
              View all projects →
            </Button>
          </Box>

          <Grid container spacing={3}>
            {featuredProjects.map((project) => (
              <Grid item xs={12} md={4} key={project.id} className="flex">
                <Card className="bg-white border border-slate-100 hover:shadow-xl hover:-translate-y-0.5 transition-all shadow-sm flex flex-col overflow-hidden rounded-lg w-full">
                  <Box className="h-44 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform hover:scale-105"
                    />
                  </Box>
                  <Box className="p-5 flex flex-col gap-2 flex-grow">
                    <span className="text-[9px] font-extrabold uppercase tracking-wider text-[#0077b6]">
                      {project.category}
                    </span>
                    <Typography variant="h6" className="font-extrabold text-[#0b132b] text-sm leading-snug">
                      {project.title}
                    </Typography>
                    <Typography variant="body2" className="text-slate-500 text-xs leading-relaxed">
                      {project.description}
                    </Typography>
                    <Box className="flex gap-1.5 flex-wrap mt-auto pt-3">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-[9px] font-bold px-2 py-0.5 bg-[#f0f8ff] text-[#0077b6] rounded">
                          {tag}
                        </span>
                      ))}
                    </Box>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
