import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAdminProject } from "../../Store/slices/authSlice";
import { Link } from "react-router-dom";
import { Card, CardContent, Typography, Box, Chip } from "@mui/material";
import { useTranslation } from "react-i18next";

const ProblemCard = ({ title, level, expected_time, name, xp }) => {
  const { t } = useTranslation();

  const getLevelColor = (level) => {
    switch (level) {
      case "easy":
        return "success";
      case "middle":
        return "warning";
      case "hard":
        return "error";
      default:
        return "default";
    }
  };

  return (
    <Card
      sx={{
        width: "70%",
        margin: "auto",
        mb: 3,
        borderRadius: 3,
        boxShadow: 4,
        backgroundColor: "#ffffff",
        transition: "0.3s ease",
        "&:hover": { boxShadow: 6 },
      }}
    >
      <CardContent sx={{ p: 4 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Typography variant="h6" fontWeight="bold">
            {title}
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Chip label={t(level)} color={getLevelColor(level)} size="small" />
            <Typography variant="body2" color="text.secondary">
              {expected_time} {t("minutes")}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {xp} {t("xp")}
            </Typography>
          </Box>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          {name}
        </Typography>
      </CardContent>
    </Card>
  );
};

const EditProject = () => {
  const dispatch = useDispatch();
  const { problem, isLoading, error, token } = useSelector(
    (state) => state.auth
  );
  const hasFetched = useRef(false);
  const { t } = useTranslation();

  useEffect(() => {
    if (token && !hasFetched.current) {
      hasFetched.current = true;
      dispatch(fetchAdminProject())
        .unwrap()
        .catch(() => {});
    }
  }, [dispatch, token]);

  const PROBLEMS_MAP = problem || [];

  if (error) {
    return (
      <Box
        sx={{
          backgroundColor: "transparent",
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
          backgroundColor: "transparent",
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

  return (
    <Box sx={{ flexGrow: 1, p: 3, backgroundColor: "transparent" }}>
      <Box sx={{ textAlign: "center", mb: 4, pt: "90px" }}>
        <Typography
          variant="h3"
          component="h1"
          sx={{ fontWeight: "bold", color: "#fff" }}
        >
          {t("edit_Project")}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 1, color: "#eee" }}>
          {t("topPerformersDescription")}
        </Typography>
      </Box>

      <Box>
        {PROBLEMS_MAP.map((problem) => (
          <Link
            to={`/editproject/${problem.id}-edit`}
            style={{ textDecoration: "none" }}
            key={problem.id}
          >
            <ProblemCard
              title={problem.Title}
              level={problem.Difficulty}
              expected_time={problem.TimeLimit}
              name={problem.ShortDescription}
              xp={problem.XPReward}
            />
          </Link>
        ))}
      </Box>
    </Box>
  );
};

export default EditProject;
