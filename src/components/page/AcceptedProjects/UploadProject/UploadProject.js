import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchProblemDetail,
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

const UploadProject = ({ setAlert }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const problemId = id.split("-")[0];
  const { problemDetail, isLoading, error, successMessage, token } =
    useSelector((state) => state.auth);
  const hasFetchedDetail = useRef(false);
  const [formData, setFormData] = useState({
    submitted_file: "",
  });
  const [formErrors, setFormErrors] = useState({
    submitted_file: "",
  });

  // Fetch problem detail on mount
  useEffect(() => {
    if (token) {
      if (!hasFetchedDetail.current) {
        hasFetchedDetail.current = true;
        dispatch(fetchProblemDetail(problemId))
          .unwrap()
          .catch((err) => {
            console.error("Fetch Problem Detail Error:", err);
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
        setAlert({
          open: true,
          severity: "error",
          message: error,
        });
      }
      dispatch(clearError());
    }
    if (successMessage) {
      if (typeof setAlert === "function") {
        setAlert({
          open: true,
          severity: "success",
          message: successMessage,
        });
      }
      dispatch(clearSuccessMessage());
      navigate("/select-projects");
    }
  }, [error, successMessage, setAlert, dispatch, navigate]);

  // Handle input changes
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

  // Handle project link submission
  const handleSubmitProjectLink = () => {
    let hasErrors = false;
    const newErrors = {
      submitted_file: formData.submitted_file ? "" : "File URL is required",
    };
    if (
      formData.submitted_file &&
      !formData.submitted_file.startsWith("http")
    ) {
      newErrors.submitted_file = "File URL must start with http or https";
    }
    setFormErrors(newErrors);
    Object.values(newErrors).forEach((error) => {
      if (error) hasErrors = true;
    });
    if (!hasErrors) {
      if (isNaN(parseInt(problemId))) {
        if (typeof setAlert === "function") {
          setAlert({
            open: true,
            severity: "error",
            message: "Invalid project ID in URL",
          });
        }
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
      if (typeof setAlert === "function") {
        setAlert({
          open: true,
          severity: "error",
          message: "Please provide a valid file URL.",
        });
      }
    }
  };

  // Function to determine chip color based on difficulty level
  const getLevelColor = (level) => {
    switch (level?.toLowerCase()) {
      case "easy":
        return "success";
      case "MMiddle":
      case "intermediate":
        return "warning";
      case "hard":
        return "error";
      default:
        return "default";
    }
  };

  // Format the created_at date
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Loading state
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

  // Error or no data state
  if (error === "Failed to fetch problem details" || !problemDetail) {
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
        <Paper
          sx={{
            p: 4,
            bgcolor: "#374151",
            borderRadius: 2,
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          <Typography
            variant="h6"
            sx={{ color: "#EF4444", textAlign: "center" }}
          >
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
          maxWidth: 800,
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
            fontSize: { xs: "1.75rem", sm: "2.125rem" },
          }}
        >
          {problemDetail.title || "Untitled Problem"}
        </Typography>

        <Divider sx={{ bgcolor: "#6B7280", mb: 3 }} />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
          }}
        >
          <Box sx={{ mb: 3 }}>
            <Typography
              variant="h6"
              sx={{ color: "#FFF", fontWeight: "medium", mb: 1 }}
            >
              Difficulty
            </Typography>
            <Chip
              label={problemDetail.difficulty || "Unknown"}
              color={getLevelColor(problemDetail.difficulty)}
              sx={{
                fontWeight: "medium",
                textTransform: "capitalize",
              }}
            />
          </Box>

          <Box sx={{ mb: 3 }}>
            <Typography
              variant="h6"
              sx={{ color: "#FFF", fontWeight: "medium", mb: 1 }}
            >
              Time Limit
            </Typography>
            <Typography sx={{ color: "#F3F4F6" }}>
              {problemDetail.time_limit
                ? `${problemDetail.time_limit} minutes`
                : "N/A"}
            </Typography>
          </Box>

          <Box sx={{ mb: 3 }}>
            <Typography
              variant="h6"
              sx={{ color: "#FFF", fontWeight: "medium", mb: 1 }}
            >
              Created At
            </Typography>
            <Typography sx={{ color: "#F3F4F6" }}>
              {formatDate(problemDetail.time_limit)}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Typography
            variant="h6"
            sx={{ color: "#FFF", fontWeight: "medium", mb: 1 }}
          >
            Description
          </Typography>
          <Typography sx={{ color: "#F3F4F6", lineHeight: 1.6 }}>
            {problemDetail.long_description || "No description available."}
          </Typography>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="File URL"
              name="submitted_file"
              value={formData.submitted_file}
              onChange={handleInputChange}
              sx={{
                backgroundColor: "#2D3748",
                mb: 2,
                "& .MuiOutlinedInput-root": {
                  color: "#F3F4F6",
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#4B5563",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#60A5FA",
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#60A5FA",
                  },
                },
                "& .MuiInputLabel-root": { color: "#F3F4F6" },
                "& .MuiInputLabel-root.Mui-focused": { color: "#60A5FA" },
              }}
              error={!!formErrors.submitted_file}
              helperText={formErrors.submitted_file}
            />
          </Grid>
          <Grid item xs={12}>
            <Box sx={{ display: "flex", gap: 2 }}>
              <Button
                variant="contained"
                onClick={handleSubmitProjectLink}
                disabled={isLoading}
                sx={{ backgroundColor: "#10B981", color: "#F3F4F6", flex: 1 }}
              >
                {isLoading ? (
                  <CircularProgress size={24} sx={{ color: "#F3F4F6" }} />
                ) : (
                  "Submit Project Link"
                )}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default UploadProject;
