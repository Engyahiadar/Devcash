// Frameworks (final).jsx
// Finalized frameworks component — uses i18n, safe normalization, and robust fallbacks

import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box, Typography, Avatar } from "@mui/material";
import { fetchFrameworks } from "../../Store/slices/authSlice";
import classes from "../container1.module.css";
import { useTranslation } from "react-i18next";

const Achievement = ({ title, Title, Criteria = "", framework_url = "" }) => {
  const displayTitle = Title || title || "Untitled";
  const displayCriteria = Criteria || "";

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 4,
        paddingY: 3,
        paddingX: 4,
        borderRadius: "12px",
        transition: "all 0.3s ease",
        width: "100%",
        backgroundColor: "rgba(255, 255, 255, 0.05)",
      }}
    >
      <Avatar
        alt={displayTitle}
        src={framework_url}
        sx={{
          width: 80,
          height: 80,
          border: "2px solid #3c9ee7",
          bgcolor: "transparent",
        }}
      />

      <Box>
        <Typography
          variant="h5"
          sx={{
            fontWeight: "bold",
            color: "white",
            fontSize: { xs: "1rem", sm: "1.3rem", md: "1.5rem", lg: "1.75rem" },
          }}
        >
          {displayTitle}
        </Typography>

        {/* Uncomment if you want to show criteria/description */}
        {/*
        <Typography variant="body1" sx={{ color: '#cbd5e0', fontSize: { xs: '0.75rem', sm: '0.95rem', md: '1.1rem' }, mt: 0.5 }}>
          {displayCriteria}
        </Typography>
        */}
      </Box>
    </Box>
  );
};

const normalizeFramework = (f) => {
  if (!f) return { id: undefined, title: "Untitled", criteria: "", icon: "" };

  const title =
    f.title || f.name || f.title_en || f.framework_title || "Untitled";
  const criteria = f.description || f.shortDescription || f.criteria || "";
  const icon =
    f.framework_icon ||
    f.icon_url ||
    f.icon ||
    f.image ||
    f.framework_url ||
    "";
  const id = f.id ?? f._id ?? undefined;

  return { id, title, criteria, icon };
};

const Framwork = () => {
  const dispatch = useDispatch();
  const { frameworks, isLoading, error, token } = useSelector(
    (state) => state.auth || {}
  );
  const hasFetched = useRef(false);
  const { t } = useTranslation();

  useEffect(() => {
    if (token && !hasFetched.current) {
      hasFetched.current = true;
      dispatch(fetchFrameworks())
        .unwrap()
        .catch(() => {});
    }
  }, [dispatch, token]);

  // safe fallback: handle arrays or objects
  const achievements = Array.isArray(frameworks)
    ? frameworks
    : frameworks
    ? Object.values(frameworks)
    : [];

  if (error) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
        }}
      >
        <Typography variant="h6" color="error">
          {error}
        </Typography>
      </Box>
    );
  }

  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
        }}
      >
        <Typography variant="h6">{t("loading") || "Loading..."}</Typography>
      </Box>
    );
  }

  if (achievements.length === 0) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
        }}
      >
        <Typography variant="h6">
          {t("noFrameworks") || t("noFrameworks") || "No frameworks found..."}
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{ flexGrow: 1, px: { xs: 2, sm: 3, md: 5 }, pt: "90px" }}
      className={classes.container1}
    >
      <Box sx={{ textAlign: "center", mb: 4, px: { xs: 1, sm: 3, md: 5 } }}>
        <Typography
          variant="h2"
          component="h1"
          color="white"
          sx={{
            fontWeight: "bold",
            fontSize: { xs: "1.8rem", sm: "2.5rem", md: "3.5rem", lg: "4rem" },
            lineHeight: 1.1,
          }}
        >
          {t("all_frameworks")}
        </Typography>

        <Typography
          variant="h6"
          color="#ccc"
          sx={{ mt: 1, fontSize: { xs: "0.8rem", sm: "1rem", md: "1.25rem" } }}
        >
          {t("top_performers")}
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(400px , 1fr))",
          gap: 4,
          width: "100%",
          maxWidth: "100%",
          margin: "0 auto",
        }}
      >
        {achievements.map((achievementRaw, index) => {
          const { id, title, criteria, icon } =
            normalizeFramework(achievementRaw);
          const key = id ?? index;

          return (
            <Achievement
              title={title}
              Criteria={criteria}
              framework_url={icon}
              key={key}
            />
          );
        })}
      </Box>
    </Box>
  );
};

export default Framwork;
