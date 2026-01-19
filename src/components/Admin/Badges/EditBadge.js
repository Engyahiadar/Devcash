import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box, Typography, Avatar } from "@mui/material";
import { fetchBadges } from "../../Store/slices/authSlice";
import classes from "./container1.module.css";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Achievement = ({ Title, Criteria, rarity, icon_url }) => (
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
      "&:hover": {
        backgroundColor: "rgba(255, 255, 255, 0.1)",
        boxShadow: "0 6px 18px rgba(0, 0, 0, 0.3)",
        marginX: 1,
      },
    }}
  >
    <Avatar
      alt="Icon"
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
          fontSize: {
            xs: "1rem",
            sm: "1.3rem",
            md: "1.5rem",
            lg: "1.75rem",
          },
        }}
      >
        {Title}
      </Typography>
      <Typography
        variant="body1"
        sx={{
          color: "#cbd5e0",
          fontSize: {
            xs: "0.75rem",
            sm: "0.95rem",
            md: "1.1rem",
          },
          mt: 0.5,
        }}
      >
        {Criteria}
      </Typography>
    </Box>
  </Box>
);

const AllBadges = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { badges, isLoading, error, token } = useSelector(
    (state) => state.auth
  );
  const hasFetched = useRef(false);

  useEffect(() => {
    if (token && !hasFetched.current) {
      hasFetched.current = true;
      dispatch(fetchBadges())
        .unwrap()
        .catch(() => {});
    }
  }, [dispatch, token]);

  const achievements = badges || [];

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

  if (badges.length === 0) {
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
        <Typography variant="h6">{t("not_available")}</Typography>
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
            fontSize: {
              xs: "1.8rem",
              sm: "2.5rem",
              md: "3.5rem",
              lg: "4rem",
            },
            lineHeight: 1.1,
          }}
        >
          {t("edit_badge")}
        </Typography>
        <Typography
          variant="h6"
          color="#ccc"
          sx={{
            mt: 1,
            fontSize: {
              xs: "0.8rem",
              sm: "1rem",
              md: "1.25rem",
            },
          }}
        >
          {t("leaderboard_description")}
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
        {achievements.map((achievement, index) => (
          <Link to={`/editbadge/${achievement.id}-edit`} key={index}>
            <Achievement {...achievement} />
          </Link>
        ))}
      </Box>
    </Box>
  );
};

export default AllBadges;
