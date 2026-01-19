import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjectReviews } from "../../Store/slices/authSlice";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  Card,
  CardContent,
  Typography,
  Box,
  CircularProgress,
  Avatar,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";

// --- ProblemCard Component
const ProblemCard = ({
  title,
  StartDate,
  userName,
  ShortDescription,
  FinishDate,
  avatar_url,
  Submittedfile,
}) => {
  const { t } = useTranslation();
  const [copiedOpen, setCopiedOpen] = useState(false);

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedOpen(true);
    } catch (e) {
      // fallback: still show confirmation on failure attempt
      setCopiedOpen(true);
    }
  };

  const handleCloseCopied = (event, reason) => {
    if (reason === "clickaway") return;
    setCopiedOpen(false);
  };

  const handleKeyDownCopy = (e, text) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.stopPropagation(); // IMPORTANT: stop card navigation for keyboard interaction
      handleCopy(text);
    }
  };

  return (
    <Card
      sx={{
        /* ======= UPDATED CARD STYLING ONLY ======= */
        width: "100%",
        minHeight: 200,
        maxHeight: 280,
        borderRadius: 3,
        p: { xs: 1, sm: 1.25 },
        background: "linear-gradient(180deg, #ffffff 0%, #f4f9ff 60%)",
        border: "1px solid rgba(13,71,161,0.06)",
        boxShadow: "0 8px 24px rgba(16,24,40,0.06)",
        transition:
          "transform 0.28s cubic-bezier(.2,.9,.3,1), box-shadow 0.28s cubic-bezier(.2,.9,.3,1)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        overflow: "hidden",
        "&:hover": {
          boxShadow: "0 20px 60px rgba(13,71,161,0.12)",
          transform: "translateY(-8px) scale(1.01)",
        },
        "@media (max-width:600px)": {
          minHeight: 180,
          maxHeight: 260,
        },
        /* ========================================= */
      }}
    >
      <CardContent
        sx={{
          /* subtle internal spacing */
          display: "flex",
          flexDirection: "column",
          gap: 1,
          p: { xs: 1.25, sm: 1.75, md: 2 },
          boxSizing: "border-box",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1.5,
            flexWrap: "wrap",
          }}
        >
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              variant="h6"
              component="div"
              fontWeight={900}
              textAlign="left"
              lineHeight={1.06}
              sx={{
                /* larger, bolder title (UPDATED) */
                fontSize: { xs: "1.15rem", sm: "1.3rem", md: "1.5rem" },
                color: "#0b3a66",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                mb: 0.6,
                letterSpacing: "-0.3px",
              }}
            >
              {title}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              textAlign="left"
              lineHeight={1.36}
              sx={{
                fontSize: { xs: "0.92rem", sm: "0.98rem" },
                color: "#455a64",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {ShortDescription}
            </Typography>
          </Box>

          <Avatar
            src={avatar_url}
            sx={{
              width: { xs: 52, sm: 60 },
              height: { xs: 52, sm: 60 },
              border: "3px solid #fff",
              boxShadow: "0 6px 16px rgba(16,24,40,0.08)",
              ml: 1,
            }}
          />
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 0.5,
            mt: "auto",
          }}
        >
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              /* USER NAME unchanged (left as before) */
              fontWeight: 700,
              fontSize: "0.86rem",
              color: "#37474f",
              display: "flex",
              alignItems: "center",
              gap: 0.5,
            }}
          >
            {t("review_project_page.user_name")}:{" "}
            <span style={{ fontWeight: 600, color: "#263238", marginLeft: 6 }}>
              {userName}
            </span>
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              /* START DATE: made bolder + larger (UPDATED) */
              fontWeight: 800,
              fontSize: { xs: "0.95rem", sm: "1rem" },
              color: "#546e7a",
              display: "flex",
              alignItems: "center",
              gap: 0.5,
            }}
          >
            {t("review_project_page.start_date")}:{" "}
            <span
              style={{
                fontWeight: 700,
                color: "#37474f",
                marginLeft: 6,
                fontSize: { xs: "0.95rem", sm: "1rem" },
              }}
            >
              {new Date(StartDate).toLocaleDateString()}
            </span>
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              /* FINISH DATE: made bolder + larger (UPDATED) */
              fontWeight: 800,
              fontSize: { xs: "0.95rem", sm: "1rem" },
              color: "#546e7a",
              display: "flex",
              alignItems: "center",
              gap: 0.5,
            }}
          >
            {t("review_project_page.finish_date")}:{" "}
            <span
              style={{
                fontWeight: 700,
                color: "#37474f",
                marginLeft: 6,
                fontSize: { xs: "0.95rem", sm: "1rem" },
              }}
            >
              {new Date(FinishDate).toLocaleDateString()}
            </span>
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              padding: "8px 10px",
              borderRadius: 1,
              background:
                "linear-gradient(90deg, rgba(13,71,161,0.03), rgba(2,136,209,0.01))",
              marginTop: 0.5,
            }}
          >
            {t("review_project_page.github_link")}:{" "}
            {/* clickable span that only copies (no navigation) */}
            <span
              role="button"
              tabIndex={0}
              onClick={(e) => {
                e.stopPropagation(); // IMPORTANT: stop card navigation when user clicks this span
                handleCopy(Submittedfile);
              }}
              onKeyDown={(e) => handleKeyDownCopy(e, Submittedfile)}
              style={{
                color: "#0d47a1",
                textDecoration: "underline",
                cursor: "pointer",
                outline: "none",
                fontWeight: 700,
                fontSize: "0.92rem",
              }}
            >
              {Submittedfile}
            </span>
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation(); // IMPORTANT: stop card navigation when user clicks icon
                handleCopy(Submittedfile);
              }}
              sx={{
                color: "#0d47a1",
                "&:hover": { bgcolor: "rgba(13,71,161,0.06)" },
                ml: 0.5,
              }}
              aria-label="Copy link"
            >
              <ContentCopyIcon fontSize="small" />
            </IconButton>
          </Typography>
        </Box>
      </CardContent>

      {/* Snackbar confirmation */}
      <Snackbar
        open={copiedOpen}
        autoHideDuration={1800}
        onClose={handleCloseCopied}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert onClose={handleCloseCopied} severity="success" sx={{ width: "100%" }}>
          Copied to clipboard
        </Alert>
      </Snackbar>
    </Card>
  );
};

// --- ReviewProject Component
const ReviewProject = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { pendingProjectReviews, isLoading, error, token } = useSelector(
    (state) => state.auth
  );
  const hasFetched = useRef(false);

  useEffect(() => {
    if (token && !hasFetched.current) {
      hasFetched.current = true;
      dispatch(fetchProjectReviews())
        .unwrap()
        .catch(() => {});
    }
  }, [dispatch, token]);

  const PROBLEMS_MAP = pendingProjectReviews || [];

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
            {t("review_project_page.title")}
          </Typography>
          <Typography variant="body1" mt={1} color="#ccc">
            {t("review_project_page.subtitle")}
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
          {PROBLEMS_MAP.length > 0 ? (
            PROBLEMS_MAP.map((problem) => (
              <Link
                key={problem.id}
                to={`/review-project/${problem.id}`}
                style={{ textDecoration: "none", display: "flex" }}
              >
                <ProblemCard
                  title={problem.project.Title}
                  avatar_url={problem.user.avatar_url}
                  userName={problem.user.name}
                  StartDate={problem.StartDate}
                  FinishDate={problem.FinishDate}
                  ShortDescription={problem.project.ShortDescription}
                  Submittedfile={problem.Submittedfile}
                />
              </Link>
            ))
          ) : (
            <Typography variant="h6">
              {t("review_project_page.no_projects_found")}
            </Typography>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default ReviewProject;
