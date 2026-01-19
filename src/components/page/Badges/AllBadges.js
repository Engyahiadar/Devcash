// AllBadges (updated).jsx
// Safer, normalized rendering for the badges list
// - Avoids crashes when `badges` is undefined
// - Normalizes backend fields to UI props (title, criteria, icon)
// - Uses safe defaults and better keys

import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box, Typography, Avatar } from "@mui/material";
import { fetchBadges } from "../../Store/slices/authSlice";
import classes from "../container1.module.css";
import { useTranslation } from "react-i18next";

const Achievement = ({ Title = "Untitled", Criteria = "", icon_url = "" }) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      gap: 4,
      py: 3,
      px: 4,
      borderRadius: "12px",
      transition: "all 0.3s ease",
      width: "100%",
      backgroundColor: "rgba(255, 255, 255, 0.05)",
    }}
  >
    <Avatar
      alt={Title}
      src={icon_url}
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
        {Title}
      </Typography>

      <Typography
        variant="body1"
        sx={{
          color: "#cbd5e0",
          fontSize: { xs: "0.75rem", sm: "0.95rem", md: "1.1rem" },
          mt: 0.5,
        }}
      >
        {Criteria}
      </Typography>
    </Box>
  </Box>
);

const normalizeBadge = (b) => {
  if (!b) return { id: undefined, title: "Untitled", criteria: "", icon: "" };

  const title =
    b.title || b.title_en || b.titleEN || b.badge_title || b.name || "Untitled";
  const criteria =
    b.criteria || b.criteria_en || b.description || b.shortDescription || "";
  const icon = b.icon_url || b.badge_icon || b.icon || b.image || "";
  const id = b.id ?? b._id ?? undefined;

  return { id, title, criteria, icon };
};

const AllBadges = () => {
  const dispatch = useDispatch();
  const { badges, isLoading, error, token } = useSelector(
    (state) => state.auth || {}
  );
  const hasFetched = useRef(false);
  const { t } = useTranslation();

  useEffect(() => {
    if (token && !hasFetched.current) {
      hasFetched.current = true;
      dispatch(fetchBadges())
        .unwrap()
        .catch(() => {
          // swallow here; error will be reflected in redux state
        });
    }
  }, [dispatch, token]);

  // safe fallback
  const achievements = Array.isArray(badges)
    ? badges
    : badges
    ? Object.values(badges)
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
        <Typography variant="h6">{t("loading")}</Typography>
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
        <Typography variant="h6">{t("no_badges")}</Typography>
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
          {t("all_badges")}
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
          const { id, title, criteria, icon } = normalizeBadge(achievementRaw);
          const key = id ?? index;

          return (
            <Achievement
              Title={title}
              Criteria={criteria}
              icon_url={icon}
              key={key}
            />
          );
        })}
      </Box>
    </Box>
  );
};

export default AllBadges;
