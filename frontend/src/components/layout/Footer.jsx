import { Box, Container, Typography, Grid, IconButton } from "@mui/material";
import logoWhiteSvg from "../../assets/logo-white.svg";
import {
  Phone as PhoneIcon,
  Email as EmailIcon,
  Room as RoomIcon,
  AccessTime as AccessTimeIcon,
  Facebook as FacebookIcon,
  LinkedIn as LinkedInIcon,
  Twitter as TwitterIcon,
} from "@mui/icons-material";
import { company } from "../../data/company";

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <Box component="footer" className="bg-[#050a18] text-white/70 border-t-2 border-[#0077b6] pt-16 mt-auto">
      <Container maxWidth="lg">
        <Grid container spacing={5} className="pb-12">
          {/* Brand/Summary Column */}
          <Grid item xs={12} md={6} lg={4} className="flex flex-col gap-5">
            <Box className="flex items-center">
              <img
                src={logoWhiteSvg}
                alt="Niveks Technologies"
                className="h-9 w-auto object-contain"
                style={{ maxWidth: 190 }}
              />
            </Box>
            <Typography variant="body2" className="leading-relaxed text-white/60 text-sm md:text-base">
              We are dedicated to delivering cutting-edge technology services that empower organizations to improve efficiency, enhance productivity, and drive digital transformation.
            </Typography>
            <Box className="flex items-center gap-3 mt-2">
              <IconButton href={company.socials.facebook} target="_blank" size="small" className="text-white/60 hover:text-white hover:bg-[#00b4d8] border border-white/10 rounded-full transition-all" aria-label="Facebook">
                <FacebookIcon sx={{ fontSize: 16 }} />
              </IconButton>
              <IconButton href={company.socials.linkedin} target="_blank" size="small" className="text-white/60 hover:text-white hover:bg-[#00b4d8] border border-white/10 rounded-full transition-all" aria-label="LinkedIn">
                <LinkedInIcon sx={{ fontSize: 16 }} />
              </IconButton>
              <IconButton href={company.socials.twitter} target="_blank" size="small" className="text-white/60 hover:text-white hover:bg-[#00b4d8] border border-white/10 rounded-full transition-all" aria-label="Twitter">
                <TwitterIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Box>
          </Grid>

          {/* Quick Links Column */}
          <Grid item xs={12} sm={6} md={3} lg={2} className="flex flex-col gap-4">
            <Typography variant="subtitle1" className="text-white font-bold relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-[#00b4d8]">
              Quick Links
            </Typography>
            <ul className="list-none p-0 m-0 flex flex-col gap-2.5 text-sm md:text-base">
              <li>
                <a href="#hero" onClick={(e) => handleLinkClick(e, "#hero")} className="hover:text-[#00b4d8] hover:translate-x-1 inline-block transition-all">Home</a>
              </li>
              <li>
                <a href="#overview" onClick={(e) => handleLinkClick(e, "#overview")} className="hover:text-[#00b4d8] hover:translate-x-1 inline-block transition-all">About Us</a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, "#services")} className="hover:text-[#00b4d8] hover:translate-x-1 inline-block transition-all">Our Services</a>
              </li>
              <li>
                <a href="#approach" onClick={(e) => handleLinkClick(e, "#approach")} className="hover:text-[#00b4d8] hover:translate-x-1 inline-block transition-all">Our Approach</a>
              </li>
              <li>
                <a href="#clients" onClick={(e) => handleLinkClick(e, "#clients")} className="hover:text-[#00b4d8] hover:translate-x-1 inline-block transition-all">Projects</a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleLinkClick(e, "#contact")} className="hover:text-[#00b4d8] hover:translate-x-1 inline-block transition-all">Contact Us</a>
              </li>
            </ul>
          </Grid>

          {/* Services Column */}
          <Grid item xs={12} sm={6} md={3} lg={2} className="flex flex-col gap-4">
            <Typography variant="subtitle1" className="text-white font-bold relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-[#00b4d8]">
              Services
            </Typography>
            <ul className="list-none p-0 m-0 flex flex-col gap-2.5 text-sm md:text-base">
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, "#services")} className="hover:text-[#00b4d8] hover:translate-x-1 inline-block transition-all">Software Dev</a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, "#services")} className="hover:text-[#00b4d8] hover:translate-x-1 inline-block transition-all">EDMS & CMS</a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, "#services")} className="hover:text-[#00b4d8] hover:translate-x-1 inline-block transition-all">Digitization</a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, "#services")} className="hover:text-[#00b4d8] hover:translate-x-1 inline-block transition-all">IT Infrastructure</a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, "#services")} className="hover:text-[#00b4d8] hover:translate-x-1 inline-block transition-all">Cybersecurity</a>
              </li>
            </ul>
          </Grid>

          {/* Contact Details Column */}
          <Grid item xs={12} md={6} lg={4} className="flex flex-col gap-4">
            <Typography variant="subtitle1" className="text-white font-bold relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-[#00b4d8]">
              Contact Info
            </Typography>
            <ul className="list-none p-0 m-0 flex flex-col gap-3.5 text-sm md:text-base">
              <li className="flex gap-2.5 items-start">
                <RoomIcon sx={{ fontSize: 18 }} className="text-[#00b4d8] mt-1 shrink-0" />
                <span className="text-white/60">{company.address}</span>
              </li>
              <li className="flex gap-2.5 items-start">
                <PhoneIcon sx={{ fontSize: 18 }} className="text-[#00b4d8] mt-1 shrink-0" />
                <span className="text-white/60">
                  <a href={`tel:${company.phone}`} className="hover:text-[#00b4d8] transition-colors">{company.phone}</a>
                </span>
              </li>
              <li className="flex gap-2.5 items-start">
                <EmailIcon sx={{ fontSize: 18 }} className="text-[#00b4d8] mt-1 shrink-0" />
                <span className="text-white/60">
                  <a href={`mailto:${company.email}`} className="hover:text-[#00b4d8] transition-colors">{company.email}</a>
                </span>
              </li>
              <li className="flex gap-2.5 items-start">
                <AccessTimeIcon sx={{ fontSize: 18 }} className="text-[#00b4d8] mt-1 shrink-0" />
                <span className="text-white/60">{company.operatingHours}</span>
              </li>
            </ul>
          </Grid>
        </Grid>
      </Container>

      {/* Bottom copyright segment */}
      <Box className="bg-[#030610] py-6 border-t border-white/5 text-xs text-white/40">
        <Container maxWidth="lg" className="flex justify-between items-center flex-wrap gap-2">
          <Typography variant="caption" className="text-white/40">
            © {currentYear} {company.name}. All rights reserved.
          </Typography>
          <Typography variant="caption" className="text-white/40">
            Headquartered in Nairobi, Kenya 🇰🇪
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
