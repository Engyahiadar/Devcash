import React from "react";
import { Box, Typography, Card, CardContent, Avatar } from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import PeopleIcon from "@mui/icons-material/People";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import img from "../../image/Screenshot (145)_upscayl_2x_upscayl-standard-4x.png";

export default function AboutDevClashFire() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 12,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative background blobs */}
      <div
        aria-hidden
        className="absolute -left-48 -top-28 w-96 h-96 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(255,107,107,0.9), transparent 35%), radial-gradient(circle at 70% 70%, rgba(255,184,108,0.65), transparent 30%)",
          animation: "float 10s ease-in-out infinite",
        }}
      />

      <div
        aria-hidden
        className="absolute -right-48 -bottom-28 w-[28rem] h-[28rem] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(96,165,250,0.65), transparent 35%), radial-gradient(circle at 80% 80%, rgba(168,85,247,0.55), transparent 30%)",
          animation: "float 12s ease-in-out infinite reverse",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-4xl">
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          className="p-1 rounded-3xl"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(255,107,107,0.48), transparent 35%), radial-gradient(circle at 70% 70%, rgba(255,184,108,0.35), transparent 30%), linear-gradient(180deg, rgba(255,255,255,0.02), rgba(245,245,245,0.01))",
          }}
        >
          <Card
            elevation={8}
            sx={{
              borderRadius: 3,
              padding: 6,
              backdropFilter: "blur(10px)",
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
              boxShadow: "0 28px 72px rgba(10,16,24,0.45)",
            }}
          >
            <CardContent>
              <div className="flex flex-col md:flex-row items-center gap-10">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  <div className="relative inline-flex items-center justify-center">
                    <div
                      className="absolute -inset-1 rounded-full animate-pulse-slow"
                      style={{
                        background:
                          "conic-gradient(from 180deg at 50% 50%, rgba(255,122,24,0.25), rgba(175,28,255,0.2), rgba(0,219,222,0.18))",
                      }}
                    />
                    <Avatar
                      sx={{
                        width: 140,
                        height: 140,
                        border: "4px solid rgba(255,255,255,0.08)",
                      }}
                      src={img}
                      alt="DevClash"
                    />
                  </div>
                </div>

                {/* Title + Slogan */}
                <div className="flex-1 text-center md:text-left">
                  <Typography
                    component="h1"
                    variant="h2"
                    sx={{
                      fontWeight: 900,
                      letterSpacing: "-0.02em",
                      fontSize: "3rem",
                    }}
                    className="tracking-tight bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(90deg,#fff,#a78bfa,#60a5fa)",
                    }}
                  >
                    {t("devClash")}
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{
                      color: "rgba(209,213,219,0.95)",
                      mt: 1,
                      fontWeight: 600,
                      fontSize: "1.2rem",
                    }}
                  >
                    {t("slogan")}
                  </Typography>

                  <div className="mt-6 flex items-center justify-center md:justify-start gap-4">
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: "1.35rem",
                        letterSpacing: "0.02em",
                      }}
                      className="bg-clip-text text-transparent"
                    >
                      {t("ctaLine")}
                    </Typography>
                  </div>
                </div>
              </div>

              {/* Info Grid */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-12">
                {/* Mission */}
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <RocketLaunchIcon sx={{ fontSize: 38, color: "#ffb86b" }} />
                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: "#F3F4F6",
                        fontSize: "1.15rem",
                      }}
                    >
                      {t("ourMission")}
                    </Typography>
                  </div>
                  <Typography
                    sx={{
                      color: "rgba(209,213,219,0.95)",
                      fontSize: "1rem",
                    }}
                  >
                    {t("missionText")}
                  </Typography>
                </div>

                {/* System */}
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <PeopleIcon sx={{ fontSize: 38, color: "#7cc3ff" }} />
                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: "#F3F4F6",
                        fontSize: "1.15rem",
                      }}
                    >
                      {t("ourSystem")}
                    </Typography>
                  </div>
                  <Typography
                    sx={{
                      color: "rgba(209,213,219,0.95)",
                      fontSize: "1rem",
                    }}
                  >
                    {t("systemDescription")}
                  </Typography>
                </div>

                {/* Contact */}
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <EmailIcon sx={{ fontSize: 38, color: "#60a5fa" }} />
                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: "#F3F4F6",
                        fontSize: "1.15rem",
                      }}
                    >
                      {t("contactss")}
                    </Typography>
                  </div>
                  <Typography
                    sx={{
                      color: "rgba(209,213,219,0.95)",
                      fontSize: "1rem",
                    }}
                  >
                    {t("contactText")}
                  </Typography>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-14 flex flex-col md:flex-row items-center justify-between gap-6">
                <div
                  className="flex items-center gap-4 cursor-pointer"
                  onClick={() => navigate("/projects")}
                >
                  <div className="w-16 h-16 rounded-lg flex items-center justify-center bg-white/5">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 2v20M2 12h20"
                        stroke="white"
                        strokeOpacity="0.6"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <Typography
                      sx={{
                        color: "#D1D5DB",
                        fontWeight: 600,
                        fontSize: "1rem",
                      }}
                    >
                      {t("ready")}
                    </Typography>
                    <Typography
                      sx={{
                        color: "rgba(209,213,219,0.9)",
                        fontSize: "0.9rem",
                      }}
                    >
                      {t("startChallenge")}
                    </Typography>
                  </div>
                </div>

                <div className="text-right">
                  <Typography
                    sx={{
                      color: "#9CA3AF",
                      fontWeight: 500,
                      fontSize: "0.9rem",
                    }}
                  >
                    {t("footerContact")}
                  </Typography>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Box>
  );
}
