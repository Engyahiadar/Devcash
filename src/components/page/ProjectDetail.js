import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchProblemDetail,
  selectProject,
  clearError,
  clearSuccessMessage,
} from "../Store/slices/authSlice";
import {
  Box,
  Typography,
  Chip,
  CircularProgress,
  Paper,
  Divider,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Grid,
  Button,
} from "@mui/material";

const ProblemDetail = ({ setAlert }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const problemId = id.split("-")[0];
  const { problemDetail, isLoading, error, successMessage, token } = useSelector((state) => state.auth);
  const hasFetchedDetail = useRef(false);
  const [formData, setFormData] = useState({
    platform_id: "",
    framework_id: "",
    programming_language_id: "",
  });
  const [formErrors, setFormErrors] = useState({
    platform_id: "",
    framework_id: "",
    programming_language_id: "",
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

  // Handle success and error messages for project selection
  useEffect(() => {
    if (error && error !== "Failed to fetch problem details") {
      if (typeof setAlert === "function") {
        setAlert({
          open: true,
          severity: "error",
          message: error || "Failed to select project",
        });
      }
      dispatch(clearError());
    }
    if (successMessage) {
      if (typeof setAlert === "function") {
        setAlert({
          open: true,
          severity: "success",
          message: successMessage || "Project selected successfully!",
        });
      }
      dispatch(clearSuccessMessage());
      navigate("/select-projects");
    }
  }, [error, successMessage, setAlert, dispatch, navigate]);

  // Handle select input changes
  const handleSelectChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      // Reset dependent fields when a parent field changes
      if (name === "platform_id") {
        return { ...prev, platform_id: value, framework_id: "", programming_language_id: "" };
      } else if (name === "framework_id") {
        return { ...prev, framework_id: value, programming_language_id: "" };
      }
      return { ...prev, [name]: value };
    });
    setFormErrors((prev) => ({
      ...prev,
      [name]: value ? "" : `${name.replace("_id", "")} is required`,
    }));
  };

  // Handle project selection
  const handleSelectProject = () => {
    let hasErrors = false;
    const newErrors = {
      platform_id: formData.platform_id ? "" : "Platform is required",
      framework_id: formData.framework_id ? "" : "Framework is required",
      programming_language_id: formData.programming_language_id
        ? ""
        : "Programming language is required",
    };
    setFormErrors(newErrors);
    Object.values(newErrors).forEach((error) => {
      if (error) hasErrors = true;
    });
    if (!hasErrors) {
      dispatch(clearError());
      dispatch(
        selectProject({
          project_id: parseInt(problemId),
          programming_language_id: parseInt(formData.programming_language_id),
          platform_id: parseInt(formData.platform_id),
          framework_id: parseInt(formData.framework_id),
        })
      );
    } else {
      if (typeof setAlert === "function") {
        setAlert({
          open: true,
          severity: "error",
          message: "Please select a platform, framework, and programming language.",
        });
      }
    }
  };

  // Get unique platforms
  const getUniquePlatforms = () => {
    const platforms = problemDetail?.technologies?.map((tech, index) => ({
      id: tech.platform.id,
      title: tech.platform.title,
      techId: tech.id, // Use technology ID for unique key
    })) || [];
    return [...new Map(platforms.map(item => [item.id, item])).values()];
  };

  // Get frameworks based on selected platform
  const getFrameworksByPlatform = (platformId) => {
    if (!platformId) return [];
    const frameworks = problemDetail?.technologies
      ?.filter(tech => tech.platform.id === parseInt(platformId))
      .map((tech) => ({
        id: tech.framework.id,
        title: tech.framework.title,
        techId: tech.id, // Use technology ID for unique key
      })) || [];
    return [...new Map(frameworks.map(item => [item.id, item])).values()];
  };

  // Get programming languages based on selected framework
  const getLanguagesByFramework = (frameworkId) => {
    if (!frameworkId) return [];
    const languages = problemDetail?.technologies
      ?.filter(tech => tech.framework.id === parseInt(frameworkId))
      .map((tech) => ({
        id: tech.programming_language.id,
        title: tech.programming_language.title,
        techId: tech.id, // Use technology ID for unique key
      })) || [];
    return [...new Map(languages.map(item => [item.id, item])).values()];
  };

  // Determine if Select Project button should be enabled
  const isSelectButtonDisabled = () => {
    return !formData.platform_id || !formData.framework_id || !formData.programming_language_id || isLoading;
  };

  // Function to determine chip color based on difficulty level
  const getLevelColor = (level) => {
    switch (level?.toLowerCase()) {
      case "easy":
        return "success";
      case "medium":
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
  if (error === "Failed to fetch project details" || !problemDetail) {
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
          {error || "Project not found"}
        </Typography>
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
          {problemDetail.title || "Untitled project"}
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
              {formatDate(problemDetail.created_at)}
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
            <FormControl fullWidth sx={{ backgroundColor: "#2D3748", mb: 2 }}>
              <InputLabel sx={{ color: "#F3F4F6" }}>Platform</InputLabel>
              <Select
                name="platform_id"
                value={formData.platform_id}
                onChange={handleSelectChange}
                sx={{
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
                }}
                error={!!formErrors.platform_id}
              >
                <MenuItem value="">
                  <em>Select Platform</em>
                </MenuItem>
                {getUniquePlatforms().map((platform) => (
                  <MenuItem key={`platform-${platform.techId}`} value={platform.id}>
                    {platform.title}
                  </MenuItem>
                ))}
              </Select>
              {formErrors.platform_id && (
                <Typography
                  sx={{ color: "#EF4444", fontSize: "0.75rem", mt: 0.5 }}
                >
                  {formErrors.platform_id}
                </Typography>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12}>
            <FormControl
              fullWidth
              sx={{ backgroundColor: "#2D3748", mb: 2 }}
              disabled={!formData.platform_id}
            >
              <InputLabel sx={{ color: "#F3F4F6" }}>Framework</InputLabel>
              <Select
                name="framework_id"
                value={formData.framework_id}
                onChange={handleSelectChange}
                sx={{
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
                }}
                error={!!formErrors.framework_id}
              >
                <MenuItem value="">
                  <em>Select Framework</em>
                </MenuItem>
                {getFrameworksByPlatform(formData.platform_id).map((framework) => (
                  <MenuItem key={`framework-${framework.techId}`} value={framework.id}>
                    {framework.title}
                  </MenuItem>
                ))}
              </Select>
              {formErrors.framework_id && (
                <Typography
                  sx={{ color: "#EF4444", fontSize: "0.75rem", mt: 0.5 }}
                >
                  {formErrors.framework_id}
                </Typography>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12}>
            <FormControl
              fullWidth
              sx={{ backgroundColor: "#2D3748", mb: 2 }}
              disabled={!formData.framework_id}
            >
              <InputLabel sx={{ color: "#F3F4F6" }}>
                Programming Language
              </InputLabel>
              <Select
                name="programming_language_id"
                value={formData.programming_language_id}
                onChange={handleSelectChange}
                sx={{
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
                }}
                error={!!formErrors.programming_language_id}
              >
                <MenuItem value="">
                  <em>Select Programming Language</em>
                </MenuItem>
                {getLanguagesByFramework(formData.framework_id).map((language) => (
                  <MenuItem key={`language-${language.techId}`} value={language.id}>
                    {language.title}
                  </MenuItem>
                ))}
              </Select>
              {formErrors.programming_language_id && (
                <Typography
                  sx={{ color: "#EF4444", fontSize: "0.75rem", mt: 0.5 }}
                >
                  {formErrors.programming_language_id}
                </Typography>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: "flex", gap: 2 }}>
              <Button
                variant="contained"
                onClick={handleSelectProject}
                disabled={isSelectButtonDisabled()}
                sx={{ backgroundColor: "#2563EB", color: "#F3F4F6", flex: 1 }}
              >
                {isLoading ? (
                  <CircularProgress size={24} sx={{ color: "#F3F4F6" }} />
                ) : (
                  "Select Project"
                )}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default ProblemDetail;
