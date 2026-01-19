import React, { useEffect } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  IconButton,
  styled,
  Avatar,
  Stack,
  CircularProgress,
} from "@mui/material";
import { Email as EmailIcon } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { fetchTopRanking, clearError } from "../../Store/slices/authSlice";
import classes from "./LeaderBoards.module.css";

// Styled components for animations and custom styles
const LeaderboardCard = styled(Card)(({ theme, rank }) => ({
  display: "flex",
  alignItems: "center",
  width: "100%",
  padding: theme.spacing(2),
  marginBottom: theme.spacing(2),
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[4],
  borderRadius: theme.shape.borderRadius,
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  borderLeft:
    rank === 1
      ? "4px solid #FFD700" // Gold for 1st
      : rank === 2
      ? "4px solid #C0C0C0" // Silver for 2nd
      : rank === 3
      ? "4px solid #CD7F32" // Bronze for 3rd
      : "none",
  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: theme.shadows[8],
  },
  // cursor: "pointer",
}));

const RankBadge = styled(Box)(({ theme, rank }) => ({
  width: 32,
  height: 32,
  borderRadius: "50%",
  backgroundColor:
    rank === 1
      ? "#FFD700" // Gold
      : rank === 2
      ? "#C0C0C0" // Silver
      : rank === 3
      ? "#CD7F32" // Bronze
      : theme.palette.grey[300],
  color: rank <= 3 ? "#fff" : theme.palette.text.primary,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: "bold",
  fontSize: "14px",
  marginRight: theme.spacing(2),
}));

const LeaderBoards = ({ setAlert }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { topRanking, isLoading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchTopRanking());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      setAlert({
        open: true,
        severity: "error",
        message: error,
      });
      setTimeout(() => dispatch(clearError()), 3000);
    }
  }, [error, setAlert, dispatch]);

  // Sample data (replace with API call in production)
  const leaderboardData = topRanking || [];

  console.log("topRanking", leaderboardData);

  const handleEmailClick = (email) => {
    window.location.href = `mailto:${email}`;
  };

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
    <Box sx={{ minHeight: "100vh", pt: "90px", px: { xs: 2, sm: 4 } }}>
      {/* Header */}
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Typography
          variant="h3"
          component="h1"
          sx={{ fontWeight: "bold", color: "#fff" }}
        >
          {t("leaderboard") || "Leaderboard"}
        </Typography>
        <Typography variant="body1" color="#eed" sx={{ mt: 1 }}>
          {t("leaderboard_description") ||
            "Top performers in the DevClash community"}
        </Typography>
      </Box>

      {/* Leaderboard Grid */}
      <Grid
        container
        spacing={2}
        justifyContent="center"
        className={classes.container1}
      >
        {/* Put each card inside its own Grid item (fixes missing contacts) */}
        {leaderboardData.map((data, index) => (
          <Grid item xs={12} md={10} lg={8} key={data.id}>
            <LeaderboardCard rank={index + 1}>
              <RankBadge rank={index + 1}>{index + 1}</RankBadge>
              <Stack sx={{ mr: 2 }}>
                <Avatar src={data.avatar_url} />
              </Stack>
              <CardContent sx={{ flexGrow: 1, p: 0 }}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: "medium", color: "text.primary" }}
                >
                  {data.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {data.TotalXP} XP
                </Typography>
              </CardContent>
              <IconButton
                onClick={(e) => {
                  e.stopPropagation(); // Prevent card click
                  handleEmailClick(data.email);
                }}
                color="primary"
                sx={{ ml: "auto" }}
              >
                <EmailIcon />
              </IconButton>
            </LeaderboardCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default LeaderBoards;
