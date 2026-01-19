import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
} from "@mui/material";
import { useTranslation } from "react-i18next";

const Contact = () => {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formErrors, setFormErrors] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => ({
      ...prev,
      [name]: value.trim()
        ? ""
        : `${name.charAt(0).toUpperCase() + name.slice(1)} is required`,
    }));
    if (
      name === "email" &&
      value &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      setFormErrors((prev) => ({ ...prev, email: "Invalid email format" }));
    }
  };

  const handleSubmit = () => {
    const errors = {
      name: formData.name.trim() ? "" : "Name is required",
      email: formData.email.trim()
        ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
          ? ""
          : "Invalid email format"
        : "Email is required",
      message: formData.message.trim() ? "" : "Message is required",
    };
    setFormErrors(errors);

    if (Object.values(errors).some((error) => error)) return;

    console.log("Contact Form Submission:", formData);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pt: "90px",
      }}
    >
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: "bold", color: "#F3F4F6" }}>
          {t("contact.title")}
        </Typography>
        <Typography variant="body1" sx={{ color: "#D1D5DB" }}>
          {t("contact.subtitle")}
        </Typography>
      </Box>
      <Card
        sx={{
          backgroundColor: "#51678b",
          padding: 3,
          borderRadius: 2,
          width: { xs: "100%", sm: "80%", md: "600px" },
        }}
      >
        <CardContent>
          <Box>
            <Typography
              variant="h5"
              sx={{ fontWeight: "bold", color: "#F3F4F6", mb: 2 }}
            >
              {t("contact.info")}
            </Typography>
            <Typography variant="body1" sx={{ color: "#D1D5DB" }}>
              {t("contact.email")}:{" "}
              <a
                href="mailto:support@devclash.com"
                className="text-[#60A5FA] hover:underline"
              >
                support@devclash.com
              </a>
            </Typography>
            <Typography variant="body1" sx={{ color: "#D1D5DB" }}>
              {t("contact.follow")}{" "}
              <a
                href="https://x.com/devclash"
                className="text-[#60A5FA] hover:underline"
              >
                X
              </a>
              ,{" "}
              <a
                href="https://github.com/devclash"
                className="text-[#60A5FA] hover:underline"
              >
                GitHub
              </a>
              ,{" "}
              <a
                href="https://linkedin.com/company/devclash"
                className="text-[#60A5FA] hover:underline"
              >
                LinkedIn
              </a>
            </Typography>
          </Box>
          <Box mt={4}>
            <Typography
              variant="h5"
              sx={{ fontWeight: "bold", color: "#F3F4F6", mb: 2 }}
            >
              {t("contact.send")}
            </Typography>
            <TextField
              fullWidth
              label={t("contact.name")}
              name="name"
              value={formData.name}
              onChange={handleChange}
              error={!!formErrors.name}
              helperText={formErrors.name}
              InputLabelProps={{ style: { color: "#F3F4F6" } }}
              InputProps={{
                style: { color: "#F3F4F6", backgroundColor: "#51678b" },
              }}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label={t("contact.email")}
              name="email"
              value={formData.email}
              onChange={handleChange}
              error={!!formErrors.email}
              helperText={formErrors.email}
              InputLabelProps={{ style: { color: "#F3F4F6" } }}
              InputProps={{
                style: { color: "#F3F4F6", backgroundColor: "#51678b" },
              }}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label={t("contact.message")}
              name="message"
              value={formData.message}
              onChange={handleChange}
              error={!!formErrors.message}
              helperText={formErrors.message}
              multiline
              rows={4}
              InputLabelProps={{ style: { color: "#F3F4F6" } }}
              InputProps={{
                style: { color: "#F3F4F6", backgroundColor: "#51678b" },
              }}
              sx={{ mb: 2 }}
            />
            <Button variant="contained" onClick={handleSubmit}>
              {t("contact.sendBtn")}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};
export default Contact;
