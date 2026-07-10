import { useState } from "react";
import { Box, Container, Typography, Grid, Card, Button } from "@mui/material";
import {
  Gavel as GavelIcon,
  Commute as CommuteIcon,
  School as SchoolIcon,
  Engineering as EngineeringIcon,
  AccountBalance as AccountBalanceIcon,
  FormatQuote as QuoteIcon,
} from "@mui/icons-material";
import { clients, testimonials, whyChoose } from "../../data/company";

// Filter category tabs matching the design reference
const filterTabs = ["All Projects", "Software Development", "Cloud Infrastructure", "Tech Consulting", "Cybersecurity"];

// Simulated portfolio projects
const portfolioProjects = [
  {
    id: 1,
    category: "SOFTWARE DEVELOPMENT",
    client: "Global Logistics Inc",
    title: "Nexus AI Logistics Engine",
    description: "Autonomous route optimization platform reducing carbon emissions and fuel...",
    image: "https://images.unsplash.com/photo-1484557052118-f32bd25b45b5?w=600&q=80",
    tag: "Global Logistics",
  },
  {
    id: 2,
    category: "INFRASTRUCTURE",
    client: "FinTrust Bank",
    title: "Hybrid-Cloud Migration Protocol",
    description: "Complete transformation of legacy banking systems to a secure, distributed...",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
    tag: "FinTrust Bank",
  },
  {
    id: 3,
    category: "SECURITY",
    client: "HealthCore Systems",
    title: "Zero-Trust Network Protocol",
    description: "Implementing comprehensive data protection and identity verification for...",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80",
    tag: "HealthCore Systems",
  },
  {
    id: 4,
    category: "SOFTWARE DEVELOPMENT",
    client: "RetailFlow",
    title: "OmniChannel POS 2.0",
    description: "A unified commerce platform bridging brick-and-mortar stores with global e...",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
    tag: "RetailFlow",
  },
  {
    id: 5,
    category: "TECH CONSULTING",
    client: "EduStart",
    title: "EdTech Roadmap Strategy",
    description: "Designing a 5-year technological growth plan to support millions of remote learners...",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80",
    tag: "EduStart",
  },
  {
    id: 6,
    category: "INFRASTRUCTURE",
    client: "TerraNet",
    title: "5G Edge Compute Core",
    description: "Building low-latency processing nodes at the edge of the network for real-time mob...",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&q=80",
    tag: "TerraNet",
  },
];

const clientIcons = {
  legal: <GavelIcon sx={{ fontSize: 28, color: "#0077b6" }} />,
  roads: <CommuteIcon sx={{ fontSize: 28, color: "#0077b6" }} />,
  school: <SchoolIcon sx={{ fontSize: 28, color: "#0077b6" }} />,
  engineering: <EngineeringIcon sx={{ fontSize: 28, color: "#0077b6" }} />,
  finance: <AccountBalanceIcon sx={{ fontSize: 28, color: "#0077b6" }} />,
};

export default function Clients({ onNavigate }) {
  const [activeTab, setActiveTab] = useState("All Projects");
  const [activeTestimonial, setActiveTestimonial] = useState(0);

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
            className="text-3xl md:text-4xl font-extrabold text-[#0b132b] leading-tight mt-3 mb-3 max-w-xl"
            sx={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Engineering solutions for tomorrow's challenges.
          </Typography>
          <Typography variant="body2" className="text-sm text-slate-400 max-w-lg leading-relaxed">
            A showcase of our most complex software engineering, infrastructure transformations, and digital innovations.
          </Typography>
        </Container>
      </Box>

      {/* ═══ FILTER TABS ═══ */}
      <Box className="py-4 border-b border-slate-100 sticky top-0 bg-white z-10">
        <Container maxWidth="lg" className="px-4">
          <Box className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-1.5 rounded text-xs font-bold whitespace-nowrap border transition-all cursor-pointer ${
                  activeTab === tab
                    ? "bg-[#0b132b] text-white border-[#0b132b]"
                    : "bg-white text-slate-600 border-slate-200 hover:border-[#0077b6] hover:text-[#0077b6]"
                }`}
              >
                {tab}
              </button>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ═══ PORTFOLIO PROJECTS GRID ═══ */}
      <Box className="py-12">
        <Container maxWidth="lg" className="px-4">
          <Grid container spacing={3}>
            {portfolioProjects.map((project) => (
              <Grid item xs={12} md={4} key={project.id} className="flex">
                <Card className="bg-white border border-slate-100 hover:shadow-xl hover:-translate-y-0.5 transition-all shadow-sm flex flex-col overflow-hidden rounded-xl w-full">
                  {/* Project image */}
                  <Box className="h-44 overflow-hidden relative">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform hover:scale-105"
                    />
                    {/* Category badge overlay */}
                    <Box className="absolute top-0 left-0 right-0 flex justify-between items-start p-3">
                      <span className="text-[8px] font-extrabold uppercase tracking-wider bg-white/90 backdrop-blur text-[#0077b6] px-2 py-1 rounded">
                        {project.category}
                      </span>
                      <span className="text-[8px] font-bold bg-[#0b132b]/80 text-white/80 px-2 py-1 rounded">
                        {project.tag}
                      </span>
                    </Box>
                  </Box>

                  {/* Content */}
                  <Box className="p-5 flex flex-col gap-2 flex-grow">
                    <Typography variant="h6" className="font-extrabold text-[#0b132b] text-sm leading-snug">
                      {project.title}
                    </Typography>
                    <Typography variant="body2" className="text-slate-500 text-xs leading-relaxed">
                      {project.description}
                    </Typography>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ═══ PARTNER CLIENTS ═══ */}
      <Box className="py-12 bg-[#f8f9fa] border-t border-slate-100">
        <Container maxWidth="lg" className="px-4">
          <Box className="text-center mb-8">
            <Typography variant="h3" className="text-xl font-extrabold text-[#0b132b] mb-1">
              Trusted By Leading Organizations
            </Typography>
            <Typography variant="body2" className="text-xs text-slate-400">
              Public agencies, institutions, and private firms that trust Niveks Technologies.
            </Typography>
          </Box>
          <Grid container spacing={2} justifyContent="center">
            {clients.map((client, index) => (
              <Grid item xs={6} sm={4} md={2.4} key={index} className="flex">
                <Card className="bg-white border border-slate-100 hover:border-[#0077b6]/20 hover:shadow-md transition-all shadow-none p-4 flex flex-col items-center text-center gap-2.5 w-full rounded-lg">
                  {clientIcons[client.iconId]}
                  <Typography variant="caption" className="font-extrabold text-[#0b132b] text-[10px] leading-snug">
                    {client.name}
                  </Typography>
                  <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wide">
                    {client.sector}
                  </span>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ═══ TESTIMONIALS ═══ */}
      <Box className="py-12 bg-white border-t border-slate-100">
        <Container maxWidth="lg" className="px-4">
          <Box className="text-center mb-10">
            <Typography variant="h3" className="text-xl font-extrabold text-[#0b132b]">
              What our partners say
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {testimonials.map((t, index) => (
              <Grid item xs={12} md={4} key={index} className="flex">
                <Card className="bg-[#f8f9fa] border border-slate-100 p-6 flex flex-col gap-4 rounded-xl w-full">
                  <QuoteIcon sx={{ fontSize: 28, color: "#0077b6", opacity: 0.4 }} />
                  <Typography variant="body2" className="text-slate-600 text-xs md:text-sm leading-relaxed italic flex-grow">
                    "{t.quote}"
                  </Typography>
                  <Box className="flex items-center gap-3 mt-auto pt-4 border-t border-slate-100">
                    <Box className="w-9 h-9 bg-[#0077b6]/10 border border-[#0077b6]/20 rounded-full flex items-center justify-center text-sm font-extrabold text-[#0077b6] shrink-0">
                      {t.author[0]}
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" className="font-extrabold text-[#0b132b] text-xs">
                        {t.author}
                      </Typography>
                      <Typography variant="caption" className="text-slate-400 text-[10px]">
                        {t.role}
                      </Typography>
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
