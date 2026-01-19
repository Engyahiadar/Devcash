import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchReviewProjectDetail,
  fetchReview,
  clearError,
  clearSuccessMessage,
} from "../../Store/slices/authSlice";
import {
  Box,
  Typography,
  CircularProgress,
  Paper,
  Divider,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Grid,
  Button,
  TextField,
} from "@mui/material";

const ReviewProblemDetail = ({ setAlert }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const problemId = id.split("-")[0];
  const { reviewProjectDetail, isLoading, error, successMessage, token } =
    useSelector((state) => state.auth);
  const hasFetchedDetail = useRef(false);

  const [reviewStatus, setReviewStatus] = useState("");
  const [xpCategories, setXpCategories] = useState([
    { xpcategory_id: 1, xp_value: "", notice: "", notice1: "UI/UX Design", error: "" },
    { xpcategory_id: 2, xp_value: "", notice: "", notice1: "Code Quality", error: "" },
    { xpcategory_id: 3, xp_value: "", notice: "", notice1: "Performance", error: "" },
    { xpcategory_id: 4, xp_value: "", notice: "", notice1: "Security", error: "" },
    { xpcategory_id: 5, xp_value: "", notice: "", notice1: "Clean Architecture", error: "" },
  ]);

  const handleCategoryChange = (index, field, value) => {
    const updatedCategories = [...xpCategories];
    updatedCategories[index] = {
      ...updatedCategories[index],
      [field]: value,
      xpcategory_id: index + 1,
    };

    if (field === "xp_value") {
      const xpValue = Number(value);
      const maxXp = reviewProjectDetail?.total_xp ? reviewProjectDetail.total_xp / 5 : 0;
      if (value && (isNaN(xpValue) || xpValue < 0)) {
        updatedCategories[index].error = "XP Value must be greater than 0";
      } else if (value && xpValue > maxXp) {
        updatedCategories[index].error = `XP Value must be ≤ ${maxXp.toFixed(0)}`;
      } else {
        updatedCategories[index].error = "";
      }
    }

    setXpCategories(updatedCategories);
  };

  const handleReviewSubmit = () => {
    // For "accepted", validate XP categories
    if (reviewStatus === "accepted") {
      const updatedCategories = xpCategories.map((cat, index) => {
        const xpValue = Number(cat.xp_value);
        const maxXp = reviewProjectDetail?.total_xp ? reviewProjectDetail.total_xp / 5 : 0;
        let error = "";
        if (cat.xp_value && (isNaN(xpValue) || xpValue < 0)) {
          error = "XP Value must be greater than 0";
        } else if (cat.xp_value && xpValue > maxXp) {
          error = `XP Value must be ≤ ${maxXp.toFixed(0)}`;
        }
        return { ...cat, error, xpcategory_id: index + 1 };
      });

      setXpCategories(updatedCategories);

      if (
        updatedCategories.some((cat) => cat.error) ||
        xpCategories.every((cat) => !cat.xp_value)
      ) {
        return; // stop if validation fails
      }
    }

    // Build payload
    const reviewData = {
      ReviewStatus: reviewStatus,
      xpcategories:
        reviewStatus === "accepted"
          ? xpCategories
              .map((cat) => ({
                xpcategory_id: cat.xpcategory_id,
                xp_value: Number(cat.xp_value),
                notice: cat.notice,
              }))
              .filter((cat) => cat.xp_value && cat.notice)
          : [], // rejected → no XP categories
    };

    dispatch(fetchReview({ projectId: problemId, reviewData }))
      .unwrap()
      .catch((err) => {
        console.error("Submit Review Error:", err);
      });
  };

  useEffect(() => {
    if (token) {
      if (!hasFetchedDetail.current) {
        hasFetchedDetail.current = true;
        dispatch(fetchReviewProjectDetail(problemId))
          .unwrap()
          .catch((err) => {
            if (typeof setAlert === "function") {
              setAlert({
                open: true,
                severity: "error",
                message: err.message || "Failed to fetch project details",
              });
            }
          });
      }
    } else {
      navigate("/login");
    }
  }, [dispatch, token, problemId, navigate, setAlert]);

  useEffect(() => {
    if (error && error !== "Failed to fetch project details") {
      if (typeof setAlert === "function") {
        setAlert({
          open: true,
          severity: "error",
          message: error || "Failed to submit review",
        });
      }
      dispatch(clearError());
    }
    if (successMessage) {
      if (typeof setAlert === "function") {
        setAlert({
          open: true,
          severity: "success",
          message: successMessage || "Review submitted successfully!",
        });
      }
      dispatch(clearSuccessMessage());
      navigate("/select-projects");
    }
  }, [error, successMessage, setAlert, dispatch, navigate]);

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
      <Box sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <CircularProgress color="primary" />
      </Box>
    );
  }

  if (error === "Failed to fetch project details" || !reviewProjectDetail) {
    return (
      <Box sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", p: 2 }}>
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
        background: "transparent",
        pt: "90px",
        px: { xs: 2, sm: 4, md: 6 },
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Paper
        sx={{
          maxWidth: 850,
          width: "100%",
          bgcolor: "#51678b",
          p: { xs: 3, sm: 4 },
          borderRadius: 3,
          boxShadow: "0 6px 16px rgba(0,0,0,0.3)",
        }}
      >
        {/* Title */}
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            color: "#FFF",
            mb: 3,
            textAlign: "center",
            fontSize: { xs: "2rem", sm: "2.5rem" },
          }}
        >
          {reviewProjectDetail.user_project.project.Title || "Untitled project"}
        </Typography>

        <Divider sx={{ bgcolor: "#6B7280", mb: 3 }} />

        {/* Status & Dates */}
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 3, mb: 3 }}>
          <Box>
            <Typography sx={{ color: "#93c5fd", fontWeight: "bold", fontSize: "1.1rem", mb: 1 }}>
              Status
            </Typography>
            <Typography sx={{ color: "#F3F4F6" }}>
              {reviewProjectDetail.user_project.Status}
            </Typography>
          </Box>
          <Box>
            <Typography sx={{ color: "#93c5fd", fontWeight: "bold", fontSize: "1.1rem", mb: 1 }}>
              Time Start
            </Typography>
            <Typography sx={{ color: "#F3F4F6" }}>
              {formatDate(reviewProjectDetail.user_project.StartDate)}
            </Typography>
          </Box>
          <Box>
            <Typography sx={{ color: "#93c5fd", fontWeight: "bold", fontSize: "1.1rem", mb: 1 }}>
              Time End
            </Typography>
            <Typography sx={{ color: "#F3F4F6" }}>
              {formatDate(reviewProjectDetail.user_project.FinishDate)}
            </Typography>
          </Box>
        </Box>

        {/* Description */}
        <Box sx={{ mb: 4 }}>
          <Typography sx={{ color: "#93c5fd", fontWeight: "bold", fontSize: "1.1rem", mb: 1 }}>
            Description
          </Typography>
          <Typography sx={{ color: "#F3F4F6", lineHeight: 1.7 }}>
            {reviewProjectDetail.user_project.project.LongDescription || "No description available."}
          </Typography>
        </Box>

        {/* User Info */}
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 3, mb: 4 }}>
          <Box>
            <Typography sx={{ color: "#93c5fd", fontWeight: "bold", fontSize: "1.1rem", mb: 1 }}>
              User Name
            </Typography>
            <Typography sx={{ color: "#F3F4F6" }}>
              {reviewProjectDetail.user_project.user.name}
            </Typography>
          </Box>
          <Box>
            <Typography sx={{ color: "#93c5fd", fontWeight: "bold", fontSize: "1.1rem", mb: 1 }}>
              Rank
            </Typography>
            <Typography sx={{ color: "#F3F4F6" }}>
              {reviewProjectDetail.user_project.user.rank}
            </Typography>
          </Box>
          <Box>
            <Typography sx={{ color: "#93c5fd", fontWeight: "bold", fontSize: "1.1rem", mb: 1 }}>
              Total XP
            </Typography>
            <Typography sx={{ color: "#F3F4F6" }}>
              {reviewProjectDetail.total_xp}
            </Typography>
          </Box>
        </Box>

        {/* Review Form */}
        <Box sx={{ mb: 3 }}>
          <Typography sx={{ color: "#93c5fd", fontWeight: "bold", fontSize: "1.3rem", mb: 2 }}>
            Submit Review
          </Typography>
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel sx={{ color: "#F3F4F6" }}>Review Status</InputLabel>
            <Select
              value={reviewStatus}
              onChange={(e) => setReviewStatus(e.target.value)}
              label="Review Status"
              sx={{
                bgcolor: "#001836",
                color: "#F3F4F6",
                "& .MuiSelect-icon": { color: "#F3F4F6" },
              }}
            >
              <MenuItem value="accepted">Accepted</MenuItem>
              <MenuItem value="error">Rejected</MenuItem>
            </Select>
          </FormControl>

          {reviewStatus === "accepted" &&
            xpCategories.map((category, index) => (
              <Box
                key={index}
                sx={{
                  mb: 3,
                  p: 3,
                  bgcolor: "#001836",
                  borderRadius: 2,
                  boxShadow: "inset 0 1px 4px rgba(0,0,0,0.4)",
                }}
              >
                <Typography sx={{ color: "#F3F4F6", mb: 2, fontWeight: "bold", fontSize: "1rem" }}>
                  {category.notice1}
                </Typography>
                <TextField
                  label="XP Value"
                  type="number"
                  value={category.xp_value}
                  onChange={(e) => handleCategoryChange(index, "xp_value", e.target.value)}
                  fullWidth
                  sx={{ mb: 2, bgcolor: "#FFF", borderRadius: 1 }}
                  error={!!category.error}
                  helperText={category.error}
                />
                <TextField
                  label="Notice"
                  value={category.notice}
                  onChange={(e) => handleCategoryChange(index, "notice", e.target.value)}
                  fullWidth
                  sx={{ bgcolor: "#FFF", borderRadius: 1 }}
                />
              </Box>
            ))}
        </Box>

        {/* Submit Button */}
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Box sx={{ display: "flex", gap: 2 }}>
              <Button
                variant="contained"
                onClick={handleReviewSubmit}
                disabled={
                  isLoading ||
                  !reviewStatus ||
                  (
                    reviewStatus !== "error" &&
                    (xpCategories.every((cat) => !cat.xp_value) ||
                      xpCategories.some((cat) => cat.error))
                  )
                }
                sx={{
                  backgroundColor: "#2563EB",
                  color: "#F3F4F6",
                  flex: 1,
                  fontWeight: "bold",
                  fontSize: "1rem",
                  py: 1.5,
                }}
              >
                {isLoading ? <CircularProgress size={24} sx={{ color: "#F3F4F6" }} /> : "Submit Review"}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default ReviewProblemDetail;
