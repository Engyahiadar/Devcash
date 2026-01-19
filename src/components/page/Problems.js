import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProblem } from "../Store/slices/authSlice";
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  CircularProgress,
} from "@mui/material";
import { useTranslation } from "react-i18next";

// --- ProblemCard Component
const ProblemCard = ({ title, level, expected_time, name, xp }) => {
  const { t } = useTranslation();

  const getLevelColor = (levelVal) => {
    switch (String(levelVal || "").toLowerCase()) {
      case "easy":
        return "success";
      case "middle":
      case "intermediate":
        return "warning";
      case "hard":
        return "error";
      default:
        return "default";
    }
  };

  const levelLabel = (lvl) =>
    t(`levels.${String(lvl || "").toLowerCase()}`, { defaultValue: lvl || "" });

  return (
    <Card
      sx={{
        width: "100%",
        minHeight: 180,
        maxHeight: 220,
        borderRadius: 2,
        backgroundColor: "#ffffff",
        transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
        display: "flex",
        flexDirection: "column",
        "&:hover": {
          boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
          transform: "translateY(-3px)",
        },
      }}
    >
      <CardContent
        sx={{
          p: 2,
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          justifyContent: "space-between",
          gap: 0.5,
          boxSizing: "border-box",
          overflow: "hidden",
        }}
      >
        <Box>
          <Typography
            variant="h6"
            component="div"
            fontWeight="bold"
            lineHeight={1.3}
            sx={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              mb: 0.5,
              color: "#333",
            }}
          >
            {title}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            lineHeight={1.3}
            sx={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              color: "#666",
            }}
          >
            {name}
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            flexWrap: "wrap",
            gap: 1,
            mt: "auto",
            pt: 1.5,
          }}
        >
          <Chip
            label={levelLabel(level)}
            color={getLevelColor(level)}
            sx={{
              flexShrink: 0,
              fontWeight: "bold",
              fontSize: "0.875rem",
            }}
          />

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              ml: "auto",
            }}
          >
            {expected_time} {t("days")}
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              pl: 0.5,
            }}
          >
            {xp} {t("xp_label")}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

// --- Problems Component
const Problems = () => {
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();
  const dir = i18n.dir(); // "ltr" or "rtl"

  const { problem, isLoading, error, token } = useSelector(
    (state) => state.auth
  );
  const hasFetched = useRef(false);

  useEffect(() => {
    if (token && !hasFetched.current) {
      hasFetched.current = true;
      dispatch(fetchProblem())
        .unwrap()
        .catch(() => {});
    }
  }, [dispatch, token]);

  const PROBLEMS_MAP = problem || [];

  if (error) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 2,
        }}
      >
        <Typography variant="h6" color="error" textAlign="center">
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
        }}
      >
        <CircularProgress color="primary" />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        px: { xs: 1.5, sm: 2, md: 3 },
        py: { xs: 4, sm: 6 },
        minHeight: "100vh",
        // keep background behavior from your original file
      }}
      dir={dir}
    >
      <Box sx={{ maxWidth: "1200px", margin: "0 auto" }}>
        <Box
          sx={{
            textAlign: "center",
            pt: { xs: 4, sm: 6 },
            pb: { xs: 2, sm: 3 },
            color: "#fff",
          }}
        >
          <Typography variant="h3" fontWeight="bold">
            {t("problems")}
          </Typography>
          <Typography variant="body1" mt={1} color="#ccc">
            {t("problems_description")}
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 4,
            justifyContent: "center",
          }}
        >
          {PROBLEMS_MAP.map((problemItem) => (
            <Link
              key={problemItem.id}
              to={`/problems/${problemItem.id}-problem`}
              style={{ textDecoration: "none", display: "flex" }}
            >
              <ProblemCard
                title={problemItem.Title}
                level={problemItem.Difficulty}
                expected_time={problemItem.TimeLimit}
                name={problemItem.ShortDescription}
                xp={problemItem.XPReward}
              />
            </Link>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Problems;
