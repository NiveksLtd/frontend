import { useState } from "react";
import {
  Box, Container, Typography, Card, TextField, Button, MenuItem, Alert, CircularProgress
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
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      // If Web3Forms Access Key is not yet set in .env, simulate submission for testing
      console.warn("VITE_WEB3FORMS_ACCESS_KEY is not configured in .env. Simulating submit.");
      setTimeout(() => {
        setSubmitted(true);
        setLoading(false);
      }, 800);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: `[Website Inquiry] ${formData.subject}`,
          message: formData.message,
          from_name: formData.name,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "General Inquiry",
          message: "",
        });
      } else {
        setErrorMsg(result.message || "Failed to send your message. Please try again.");
      }
    } catch (err) {
      console.error("Form submission error:", err);
      setErrorMsg("A network error occurred. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const fieldSx = {
    "& .MuiOutlinedInput-root": {
      fontSize: "0.85rem",
      borderRadius: "8px",
      backgroundColor: "#ffffff",
      "& fieldset": { borderColor: "#e2e8f0" },
      "&:hover fieldset": { borderColor: "#0077b6" },
      "&.Mui-focused fieldset": { borderColor: "#0077b6" },
    },
    "& .MuiInputLabel-root": { fontSize: "0.85rem" },
    "& .MuiInputLabel-root.Mui-focused": { color: "#0077b6" },
  };

  return (
    <Box sx={{ width: "100%", bgcolor: "#f8f9fa", color: "#0b132b", minHeight: "100vh" }}>
      {/* ═══ PAGE HEADER ═══ */}
      <Box sx={{ bgcolor: "#ffffff", pt: { xs: 5, md: 6 }, pb: { xs: 4, md: 5 }, borderBottom: "1px solid #f1f5f9" }}>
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
            GET IN TOUCH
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
              maxWidth: 600,
            }}
          >
            Let's Build Something Great Together
          </Typography>
          <Typography variant="body2" sx={{ color: "#64748b", fontSize: "0.9rem", maxWidth: 540, lineHeight: 1.7 }}>
            Reach out to our consultants to discuss your project, request a proposal, or schedule a discovery call.
          </Typography>
        </Container>
      </Box>

      {/* ═══ MAIN CONTENT (Side-by-side flex layout) ═══ */}
      <Box sx={{ py: { xs: 4, md: 6 } }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: 5,
              alignItems: "flex-start",
            }}
          >
            {/* Left: Contact details (35% width) */}
            <Box sx={{ flex: { md: "0 0 35%" }, width: "100%", display: "flex", flexDirection: "column", gap: 2.5 }}>
              {contactDetails.map((detail, idx) => (
                <Card
                  key={idx}
                  variant="outlined"
                  sx={{
                    bgcolor: "#ffffff",
                    borderColor: "#f1f5f9",
                    p: 3,
                    display: "flex",
                    gap: 2.5,
                    alignItems: "flex-start",
                    borderRadius: "12px",
                    transition: "all 0.2s ease",
                    "&:hover": { borderColor: "rgba(0, 119, 182, 0.2)", boxShadow: "0 6px 16px rgba(0, 119, 182, 0.05)" },
                  }}
                >
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      bgcolor: "#f0f8ff",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {detail.icon}
                  </Box>
                  <Box>
                    <Typography
                      variant="caption"
                      sx={{ fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em", fontSize: "0.65rem", display: "block", mb: 0.5 }}
                    >
                      {detail.label}
                    </Typography>
                    {detail.href ? (
                      <Typography
                        component="a"
                        href={detail.href}
                        variant="body2"
                        sx={{ color: "#0077b6", fontWeight: 700, fontSize: "0.85rem", textDecoration: "none", "&:hover": { color: "#00b4d8" } }}
                      >
                        {detail.value}
                      </Typography>
                    ) : (
                      <Typography variant="body2" sx={{ color: "#475569", fontSize: "0.85rem", lineHeight: 1.6 }}>
                        {detail.value}
                      </Typography>
                    )}
                  </Box>
                </Card>
              ))}

              {/* Map placeholder */}
              <Card
                variant="outlined"
                sx={{
                  bgcolor: "#0b132b",
                  borderColor: "#f1f5f9",
                  borderRadius: "12px",
                  overflow: "hidden",
                  mt: 1,
                }}
              >
                <Box sx={{ height: 180, position: "relative" }}>
                  <Box
                    component="img"
                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&q=80"
                    alt="Nairobi office location"
                    sx={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.5 }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 1,
                    }}
                  >
                    <RoomIcon sx={{ fontSize: 32, color: "#0077b6" }} />
                    <Typography sx={{ color: "#ffffff", fontSize: "0.85rem", fontWeight: 700 }}>
                      College House, Nairobi
                    </Typography>
                  </Box>
                </Box>
              </Card>
            </Box>

            {/* Right: Contact form (60% width) */}
            <Box sx={{ flex: 1, width: "100%" }}>
              <Card variant="outlined" sx={{ bgcolor: "#ffffff", borderColor: "#f1f5f9", borderRadius: "16px", p: { xs: 3.5, md: 5 } }}>
                {submitted ? (
                  <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justify: "center", py: 8, gap: 2, textAlign: "center" }}>
                    <Box sx={{ width: 64, height: 64, bgcolor: "#f0f8ff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <SendIcon sx={{ fontSize: 32, color: "#0077b6" }} />
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: "#0b132b", fontSize: "1.25rem" }}>
                      Message Sent!
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#64748b", fontSize: "0.85rem", maxWidth: 360, lineHeight: 1.6 }}>
                      Thank you for reaching out. A member of our team will respond within 24 business hours.
                    </Typography>
                    <Button
                      variant="outlined"
                      onClick={() => setSubmitted(false)}
                      sx={{
                        mt: 2,
                        borderColor: "#0b132b",
                        color: "#0b132b",
                        fontWeight: 700,
                        fontSize: "0.8rem",
                        textTransform: "none",
                        px: 3,
                        py: 1,
                        borderRadius: "6px",
                        "&:hover": { backgroundColor: "#0b132b", color: "#ffffff" },
                      }}
                    >
                      Send Another Message
                    </Button>
                  </Box>
                ) : (
                  <Box component="form" onSubmit={handleSubmit} id="contact-form" sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: "#0b132b", fontSize: "1.1rem" }}>
                      Send Us a Message
                    </Typography>

                    <TextField id="name" name="name" label="Full Name *" required fullWidth value={formData.name} onChange={handleChange} sx={fieldSx} />

                    <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 3 }}>
                      <TextField id="email" name="email" label="Email Address *" type="email" required fullWidth value={formData.email} onChange={handleChange} sx={fieldSx} />
                      <TextField id="phone" name="phone" label="Phone Number *" required fullWidth value={formData.phone} onChange={handleChange} sx={fieldSx} />
                    </Box>

                    <TextField
                      id="subject" name="subject" label="Subject *" select fullWidth value={formData.subject} onChange={handleChange} sx={fieldSx}
                    >
                      {subjectOptions.map((opt) => (
                        <MenuItem key={opt} value={opt} style={{ fontSize: "0.85rem" }}>{opt}</MenuItem>
                      ))}
                    </TextField>

                    <TextField id="message" name="message" label="Your Message *" multiline rows={5} required fullWidth value={formData.message} onChange={handleChange} sx={fieldSx} />

                    {errorMsg && (
                      <Alert severity="error" onClose={() => setErrorMsg("")} sx={{ fontSize: "0.85rem", borderRadius: "8px" }}>
                        {errorMsg}
                      </Alert>
                    )}

                    <Button
                      id="contact-submit"
                      type="submit"
                      variant="contained"
                      disabled={loading}
                      sx={{
                        backgroundColor: "#0b132b",
                        "&:hover": { backgroundColor: "#0077b6" },
                        fontWeight: 700,
                        fontSize: "0.85rem",
                        textTransform: "none",
                        py: 1.5,
                        borderRadius: "8px",
                        boxShadow: "none",
                        mt: 1,
                      }}
                    >
                      {loading ? <CircularProgress size={22} sx={{ color: "#ffffff" }} /> : "Submit Inquiry"}
                    </Button>
                  </Box>
                )}
              </Card>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
