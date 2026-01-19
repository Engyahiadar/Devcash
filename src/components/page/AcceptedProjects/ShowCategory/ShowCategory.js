import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchShowCategory,
  sendProjectLink,
  clearError,
  clearSuccessMessage,
} from "../../../Store/slices/authSlice";
import {
  Box,
  Typography,
  Chip,
  CircularProgress,
  Paper,
  Divider,
  Grid,
  Button,
  TextField,
} from "@mui/material";

const ShowCategory = ({ setAlert }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const problemId = id.split("-")[0];
  const { problemDetail, isLoading, error, successMessage, token } =
    useSelector((state) => state.auth);
  const hasFetchedDetail = useRef(false);
  const [formData, setFormData] = useState({ submitted_file: "" });
  const [formErrors, setFormErrors] = useState({ submitted_file: "" });

  // Fetch problem detail on mount
  useEffect(() => {
    if (token) {
      if (!hasFetchedDetail.current) {
        hasFetchedDetail.current = true;
        dispatch(fetchShowCategory(problemId))
          .unwrap()
          .catch((err) => {
            if (typeof setAlert === "function") {
              setAlert({
                open: true,
                severity: "error",
                message: err.message || "Failed to fetch problem details",
              });
            }
          });
      }
    } else {
      navigate("/login");
    }
  }, [dispatch, token, problemId, navigate, setAlert]);

  // Handle success and error messages for link submission
  useEffect(() => {
    if (error && error !== "Failed to fetch problem details") {
      if (typeof setAlert === "function") {
        setAlert({ open: true, severity: "error", message: error });
      }
      dispatch(clearError());
    }
    if (successMessage) {
      if (typeof setAlert === "function") {
        setAlert({ open: true, severity: "success", message: successMessage });
      }
      dispatch(clearSuccessMessage());
      navigate("/select-projects");
    }
  }, [error, successMessage, setAlert, dispatch, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => ({
      ...prev,
      submitted_file: value ? "" : "File URL is required",
    }));
    if (name === "submitted_file" && value && !value.startsWith("http")) {
      setFormErrors((prev) => ({
        ...prev,
        submitted_file: "File URL must start with http or https",
      }));
    }
  };

  const handleSubmitProjectLink = () => {
    let hasErrors = false;
    const newErrors = {
      submitted_file: formData.submitted_file ? "" : "File URL is required",
    };
    if (formData.submitted_file && !formData.submitted_file.startsWith("http")) {
      newErrors.submitted_file = "File URL must start with http or https";
    }
    setFormErrors(newErrors);
    Object.values(newErrors).forEach((error) => {
      if (error) hasErrors = true;
    });
    if (!hasErrors) {
      if (isNaN(parseInt(problemId))) {
        setAlert({
          open: true,
          severity: "error",
          message: "Invalid project ID in URL",
        });
        return;
      }
      dispatch(clearError());
      dispatch(
        sendProjectLink({
          project_id: parseInt(problemId),
          submitted_file: formData.submitted_file,
        })
      );
    } else {
      setAlert({
        open: true,
        severity: "error",
        message: "Please provide a valid file URL.",
      });
    }
  };

  const getLevelColor = (level) => {
    switch (level?.toLowerCase()) {
      case "easy":
        return "success";
      case "intermediate":
      case "mmiddle":
        return "warning";
      case "hard":
        return "error";
      default:
        return "default";
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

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

  if (!problemDetail) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          bgcolor: "#1F2937",
        }}
      >
        <Paper sx={{ p: 4, bgcolor: "#374151", borderRadius: 2 }}>
          <Typography variant="h6" sx={{ color: "#EF4444", textAlign: "center" }}>
            {error || "Problem not found"}
          </Typography>
        </Paper>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "transparent",
        pt: "90px",
        px: { xs: 2, sm: 4, md: 6 },
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Paper
        sx={{
          maxWidth: 900,
          width: "100%",
          bgcolor: "#374151",
          p: { xs: 3, sm: 4 },
          borderRadius: 2,
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            color: "#FFF",
            mb: 3,
            textAlign: "center",
          }}
        >
          {problemDetail.Title || "Untitled Problem"}
        </Typography>

        <Divider sx={{ bgcolor: "#6B7280", mb: 3 }} />

        <Box sx={{ mb: 2 }}>
          <Typography variant="h6" sx={{ color: "#FFF", fontWeight: "medium" }}>
            Description
          </Typography>
          <Typography sx={{ color: "#F3F4F6", lineHeight: 1.6 }}>
            {problemDetail.LongDescription || "No description available."}
          </Typography>
        </Box>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" sx={{ color: "#FFF", fontWeight: "medium" }}>
              Difficulty
            </Typography>
            <Chip
              label={problemDetail.difficulty || "Unknown"}
              color={getLevelColor(problemDetail.difficulty)}
              sx={{ textTransform: "capitalize" }}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" sx={{ color: "#FFF", fontWeight: "medium" }}>
              Time Limit
            </Typography>
            <Typography sx={{ color: "#F3F4F6" }}>
              {problemDetail.time_limit ? `${problemDetail.time_limit} minutes` : "N/A"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" sx={{ color: "#FFF", fontWeight: "medium" }}>
              Created At
            </Typography>
            <Typography sx={{ color: "#F3F4F6" }}>
              {formatDate(problemDetail.created_at)}
            </Typography>
          </Grid>
        </Grid>

        {/* XP Categories */}
        {problemDetail.xp_categories && problemDetail.xp_categories.length > 0 && (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" sx={{ color: "#FFF", fontWeight: "medium", mb: 1 }}>
              XP Categories
            </Typography>
            {problemDetail.xp_categories.map((xp) => (
              <Box
                key={xp.id}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  bgcolor: "#4B5563",
                  p: 1,
                  borderRadius: 1,
                  mb: 1,
                }}
              >
                <Typography sx={{ color: "#F3F4F6" }}>{xp.Title}</Typography>
                <Typography sx={{ color: "#10B981", fontWeight: "bold" }}>
                  {xp.pivot?.XPValue || 0}
                </Typography>
              </Box>
            ))}
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default ShowCategory;
