import { useState } from "react";
import {
  Box, Container, Typography, Grid, Card, TextField, Button, MenuItem,
} from "@mui/material";
import {
  Phone as PhoneIcon,
  Email as EmailIcon,
  Room as RoomIcon,
  AccessTime as AccessTimeIcon,
  Send as SendIcon,
} from "@mui/icons-material";
import { company } from "../../data/company";

const subjectOptions = [
  "General Inquiry",
  "Software & Web Development",
  "EDMS Systems & CMS",
  "Digitization & Scanning",
  "Cybersecurity Inquiries",
  "Consultancy & Training",
];

const contactDetails = [
  {
    icon: <RoomIcon sx={{ fontSize: 20, color: "#0077b6" }} />,
    label: "Main Office",
    value: company.address,
  },
  {
    icon: <PhoneIcon sx={{ fontSize: 20, color: "#0077b6" }} />,
    label: "Call Us",
    value: company.phone,
    href: `tel:${company.phone}`,
  },
  {
    icon: <EmailIcon sx={{ fontSize: 20, color: "#0077b6" }} />,
    label: "Email",
    value: company.email,
    href: `mailto:${company.email}`,
  },
  {
    icon: <AccessTimeIcon sx={{ fontSize: 20, color: "#0077b6" }} />,
    label: "Working Hours",
    value: company.operatingHours,
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  const fieldSx = {
    "& .MuiOutlinedInput-root": {
      fontSize: "0.8rem",
      borderRadius: "6px",
      backgroundColor: "#fff",
      "& fieldset": { borderColor: "#e2e8f0" },
      "&:hover fieldset": { borderColor: "#0077b6" },
      "&.Mui-focused fieldset": { borderColor: "#0077b6" },
    },
    "& .MuiInputLabel-root": { fontSize: "0.8rem" },
    "& .MuiInputLabel-root.Mui-focused": { color: "#0077b6" },
  };

  return (
    <Box className="w-full bg-[#f8f9fa] text-[#0b132b] min-h-screen">
      {/* ═══ PAGE HEADER ═══ */}
      <Box className="bg-white pt-14 pb-12 border-b border-slate-100">
        <Container maxWidth="lg" className="px-4">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0077b6]">
            GET IN TOUCH
          </span>
          <Typography
            variant="h1"
            className="text-3xl md:text-4xl font-extrabold text-[#0b132b] leading-tight mt-3 mb-3 max-w-xl"
            sx={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Let's Build Something Great Together
          </Typography>
          <Typography variant="body2" className="text-sm text-slate-400 max-w-lg leading-relaxed">
            Reach out to our consultants to discuss your project, request a proposal, or schedule a discovery call.
          </Typography>
        </Container>
      </Box>

      {/* ═══ MAIN CONTENT ═══ */}
      <Box className="py-12">
        <Container maxWidth="lg" className="px-4">
          <Grid container spacing={6}>
            {/* Left: Contact details */}
            <Grid item xs={12} md={4} className="flex flex-col gap-4">
              {contactDetails.map((detail, idx) => (
                <Card key={idx} className="bg-white border border-slate-100 shadow-none p-5 flex gap-4 items-start rounded-xl hover:border-[#0077b6]/15 hover:shadow-sm transition-all">
                  <Box className="w-9 h-9 bg-[#f0f8ff] rounded-md flex items-center justify-center shrink-0">
                    {detail.icon}
                  </Box>
                  <Box>
                    <Typography variant="caption" className="font-extrabold text-slate-400 uppercase tracking-wider text-[9px] block mb-0.5">
                      {detail.label}
                    </Typography>
                    {detail.href ? (
                      <a href={detail.href} className="text-[#0077b6] hover:text-[#00b4d8] text-xs font-semibold no-underline transition-colors">
                        {detail.value}
                      </a>
                    ) : (
                      <Typography variant="body2" className="text-slate-600 text-xs leading-relaxed">
                        {detail.value}
                      </Typography>
                    )}
                  </Box>
                </Card>
              ))}

              {/* Map placeholder */}
              <Card className="bg-[#0b132b] border border-slate-100 shadow-none rounded-xl overflow-hidden mt-2">
                <Box className="h-44 relative">
                  <img
                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&q=80"
                    alt="Nairobi office location"
                    className="w-full h-full object-cover opacity-50"
                  />
                  <Box className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                    <RoomIcon sx={{ fontSize: 32, color: "#0077b6" }} />
                    <span className="text-white text-xs font-bold">College House, Nairobi</span>
                  </Box>
                </Box>
              </Card>
            </Grid>

            {/* Right: Contact form */}
            <Grid item xs={12} md={8}>
              <Card className="bg-white border border-slate-100 shadow-none rounded-xl p-7 md:p-9">
                {submitted ? (
                  <Box className="flex flex-col items-center justify-center py-12 gap-4 text-center">
                    <Box className="w-16 h-16 bg-[#f0f8ff] rounded-full flex items-center justify-center">
                      <SendIcon sx={{ fontSize: 28, color: "#0077b6" }} />
                    </Box>
                    <Typography variant="h5" className="font-extrabold text-[#0b132b] text-lg">
                      Message Sent!
                    </Typography>
                    <Typography variant="body2" className="text-slate-500 text-xs max-w-xs leading-relaxed">
                      Thank you for reaching out. A member of our team will respond within 24 business hours.
                    </Typography>
                    <Button
                      variant="outlined"
                      onClick={() => setSubmitted(false)}
                      sx={{
                        mt: 2, borderColor: "#0b132b", color: "#0b132b", fontWeight: 700,
                        fontSize: "0.75rem", textTransform: "none",
                        "&:hover": { backgroundColor: "#0b132b", color: "#fff" },
                      }}
                    >
                      Send Another Message
                    </Button>
                  </Box>
                ) : (
                  <form className="flex flex-col gap-5" onSubmit={handleSubmit} id="contact-form">
                    <Typography variant="h6" className="font-extrabold text-[#0b132b] text-base mb-1">
                      Send Us a Message
                    </Typography>

                    <TextField id="name" name="name" label="Full Name *" required fullWidth value={formData.name} onChange={handleChange} sx={fieldSx} />

                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6}>
                        <TextField id="email" name="email" label="Email Address *" type="email" required fullWidth value={formData.email} onChange={handleChange} sx={fieldSx} />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField id="phone" name="phone" label="Phone Number *" required fullWidth value={formData.phone} onChange={handleChange} sx={fieldSx} />
                      </Grid>
                    </Grid>

                    <TextField
                      id="subject" name="subject" label="Subject *" select fullWidth value={formData.subject} onChange={handleChange} sx={fieldSx}
                    >
                      {subjectOptions.map((opt) => (
                        <MenuItem key={opt} value={opt} style={{ fontSize: "0.8rem" }}>{opt}</MenuItem>
                      ))}
                    </TextField>

                    <TextField id="message" name="message" label="Your Message *" multiline rows={5} required fullWidth value={formData.message} onChange={handleChange} sx={fieldSx} />

                    <Button
                      id="contact-submit"
                      type="submit"
                      variant="contained"
                      sx={{
                        backgroundColor: "#0b132b",
                        "&:hover": { backgroundColor: "#0077b6" },
                        fontWeight: 700,
                        fontSize: "0.75rem",
                        textTransform: "none",
                        py: 1.5,
                        borderRadius: "6px",
                        boxShadow: "none",
                      }}
                    >
                      Submit Inquiry
                    </Button>
                  </form>
                )}
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
