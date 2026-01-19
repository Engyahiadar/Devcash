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

// --- ProblemCard Component
const ProblemCard = ({ title, level, expected_time, name, xp }) => {
  const getLevelColor = (level) => {
    switch (String(level || "").toLowerCase()) {
      case "Easy":
      case "easy":
        return "success";
      case "middle":
      case "Middle":
      case "intermediate":
      case "Intermediate":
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
            textAlign="left"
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
            textAlign="left"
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
            label={level}
            color={getLevelColor(level)}
            sx={{
              flexShrink: 0,
              fontWeight: "bold",
              fontSize: "0.875rem", // Increased font size for the chip label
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
            {expected_time} Days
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
            {xp} XP
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

// --- Projects Component
const Projects = () => {
  const dispatch = useDispatch();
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
        background: "transform",
        direction: "ltr",
      }}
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
            PROJECTS
          </Typography>
          <Typography variant="body1" mt={1} color="#ccc">
            Training projects to boost your DevClash points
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
          {PROBLEMS_MAP.map((problem) => (
            <Link
              key={problem.id}
              to={`/projects/${problem.id}-project`}
              style={{ textDecoration: "none", display: "flex" }}
            >
              <ProblemCard
                title={problem.title}
                level={problem.difficulty}
                expected_time={problem.time_limit}
                name={problem.short_description}
                xp={problem.xp_reward}
              />
            </Link>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Projects;
