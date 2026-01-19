import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box, Typography, Avatar } from "@mui/material";
import { fetchFrameworksByAdmin } from "../../Store/slices/authSlice";
import classes from "./container1.module.css";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Achievement = ({ title, Criteria, rarity, framework_url }) => {
  const { t } = useTranslation();

  return (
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
        "&:hover": {
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          boxShadow: "0 6px 18px rgba(0, 0, 0, 0.3)",
          mx: 1,
        },
      }}
    >
      <Avatar
        alt={t("achievement.icon")}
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
          {t(title)}
        </Typography>
        {/* Optional criteria */}
        {/* <Typography variant="body1" sx={{ color: '#cbd5e0', mt: 0.5 }}>
          {t(Criteria)}
        </Typography> */}
      </Box>
    </Box>
  );
};

const AllFramwork = () => {
  const dispatch = useDispatch();
  const { frameworks, isLoading, error, token } = useSelector(
    (state) => state.auth
  );
  const hasFetched = useRef(false);
  const { t } = useTranslation();

  useEffect(() => {
    if (token && !hasFetched.current) {
      hasFetched.current = true;
      dispatch(fetchFrameworksByAdmin())
        .unwrap()
        .catch(() => {});
    }
  }, [dispatch, token]);

  const achievements = frameworks || [];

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
          {t("errorFetching")}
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

  if (frameworks.length === 0) {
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
        <Typography variant="h6">{t("noFrameworks")}</Typography>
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
          {t("editFrameworks")}
        </Typography>
        <Typography
          variant="h6"
          color="#ccc"
          sx={{ mt: 1, fontSize: { xs: "0.8rem", sm: "1rem", md: "1.25rem" } }}
        >
          {t("topPerformersDescription")}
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
          <Link to={`/editframwork/${achievement.id}-edit`} key={index}>
            <Achievement {...achievement} />
          </Link>
        ))}
      </Box>
    </Box>
  );
};

export default AllFramwork;
