import React, { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  styled,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import {
  addProject,
  fetchPlatforms,
  fetchFrameworks,
  fetchProgrammingLanguages,
  clearError,
  clearSuccessMessage,
} from "../../Store/slices/authSlice";

const StyledButton = styled(Button)(({ theme }) => ({
  py: 1.5,
  fontWeight: "bold",
  "&:hover": { backgroundColor: "#1E40AF" },
}));

// exact background values you requested
// const exactBgColor = "#000e28";
// const exactBgGradient = `linear-gradient(to to, #003266 0%, #001f3f 30%, #000e28 70%, #001632 100%)`;

const AddNewProject = ({ setAlert }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error, successMessage, platforms, frameworks, languages } =
    useSelector((state) => state.auth);
  const isAdmin = localStorage.getItem("isAdmin") === "true";

  const [formData, setFormData] = useState({
    title_translations: { en: "", ar: "" },
    short_description_translations: { en: "", ar: "" },
    long_description_translations: { en: "", ar: "" },
    difficulty_translations: { en: "", ar: "" },
    Title: "",
    ShortDescription: "",
    LongDescription: "",
    TimeLimit: "",
    Difficulty: "",
    XPReward: "",
    ExtraXP: "",
    framework_id: "",
    programming_language_id: "",
    platform_id: "",
  });

  const [formErrors, setFormErrors] = useState({
    title_translations_en: "",
    title_translations_ar: "",
    short_description_translations_en: "",
    short_description_translations_ar: "",
    long_description_translations_en: "",
    long_description_translations_ar: "",
    difficulty_translations_en: "",
    difficulty_translations_ar: "",
    Title: "",
    ShortDescription: "",
    LongDescription: "",
    TimeLimit: "",
    Difficulty: "",
    XPReward: "",
    ExtraXP: "",
  });

  const difficulties = ["Easy", "Medium", "Hard"];

  useEffect(() => {
    if (!isAdmin) {
      setAlert({
        open: true,
        severity: "error",
        message: t("access_denied_admin"),
      });
      navigate("/dashboard");
    }
  }, [isAdmin, navigate, setAlert, t]);

  useEffect(() => {
    dispatch(fetchPlatforms());
    dispatch(fetchFrameworks());
    dispatch(fetchProgrammingLanguages());
  }, [dispatch]);

  useEffect(() => {
    if (successMessage) {
      setAlert({ open: true, severity: "success", message: successMessage });
      setTimeout(() => {
        dispatch(clearSuccessMessage());
        navigate("/projects");
      }, 3000);
    }
    if (error) {
      if (typeof error === "object" && error !== null) {
        const serverErrors = {
          Title: error.Title?.[0] || "",
          ShortDescription: error.ShortDescription?.[0] || "",
          LongDescription: error.LongDescription?.[0] || "",
          TimeLimit: error.TimeLimit?.[0] || "",
          Difficulty: error.Difficulty?.[0] || "",
          XPReward: error.XPReward?.[0] || "",
          ExtraXP: error.ExtraXP?.[0] || "",
          title_translations_en: error["title_translations.en"]?.[0] || "",
          title_translations_ar: error["title_translations.ar"]?.[0] || "",
          short_description_translations_en:
            error["short_description_translations.en"]?.[0] || "",
          short_description_translations_ar:
            error["short_description_translations.ar"]?.[0] || "",
          long_description_translations_en:
            error["long_description_translations.en"]?.[0] || "",
          long_description_translations_ar:
            error["long_description_translations.ar"]?.[0] || "",
          difficulty_translations_en:
            error["difficulty_translations.en"]?.[0] || "",
          difficulty_translations_ar:
            error["difficulty_translations.ar"]?.[0] || "",
        };
        setFormErrors((prev) => ({ ...prev, ...serverErrors }));
        setAlert({
          open: true,
          severity: "error",
          message:
            Object.values(serverErrors)
              .filter((e) => e)
              .join(", ") ||
            error.message ||
            t("submission_failed"),
        });
      } else {
        setAlert({ open: true, severity: "error", message: error });
      }
      setTimeout(() => dispatch(clearError()), 3000);
    }
  }, [successMessage, error, setAlert, dispatch, navigate, t]);

  const labelFor = (name) => {
    const map = {
      Title: "title",
      ShortDescription: "short_description",
      LongDescription: "long_description",
      TimeLimit: "time_limit",
      Difficulty: "difficulty",
      XPReward: "xp_reward",
      ExtraXP: "extra_xp",
      framework_id: "framework",
      programming_language_id: "programming_language",
      platform_id: "platform",
    };
    return t(map[name] || name);
  };

  const handleTextChange = useCallback(
    (e) => {
      const { name, value } = e.target;
      console.log("handleTextChange:", { name, value });
      if (name.includes(".")) {
        const [field, lang] = name.split(".");
        setFormData((prev) => {
          const newData = {
            ...prev,
            [field]: { ...prev[field], [lang]: value },
          };
          console.log("Updated formData:", newData);
          return newData;
        });
        setFormErrors((prev) => ({
          ...prev,
          [`${field}_${lang}`]: value.trim()
            ? ""
            : `${field
                .replace("_translations", "")
                .replace("_", " ")
                .replace(/\b\w/g, (c) =>
                  c.toUpperCase()
                )} (${lang.toUpperCase()}) ${t("is_required")}`,
        }));
      } else {
        setFormData((prev) => ({
          ...prev,
          [name]: value,
        }));
        setFormErrors((prev) => ({
          ...prev,
          [name]: value.trim() ? "" : `${labelFor(name)} ${t("is_required")}`,
          ...(name === "ExtraXP" &&
          value &&
          (isNaN(value) || parseInt(value) < 0)
            ? { ExtraXP: "Extra XP must be a non-negative number" }
            : {}),
          ...(name === "XPReward" &&
          value &&
          (isNaN(value) || parseInt(value) <= 0)
            ? { XPReward: "XP Reward must be a positive number" }
            : {}),
          ...(name === "TimeLimit" &&
          value &&
          (isNaN(value) || parseInt(value) <= 0)
            ? { TimeLimit: "Time Limit must be a positive number" }
            : {}),
        }));
      }
    },
    [t]
  );

  const handleSelectChange = useCallback(
    (name) => (event) => {
      const value = event.target.value;
      setFormData((prev) => ({
        ...prev,
        [name]: value,
        ...(name === "Difficulty" && {
          difficulty_translations: {
            en: value ? value.charAt(0).toUpperCase() + value.slice(1) : "",
            ar: value
              ? value === "easy"
                ? "سهل"
                : value === "middle"
                ? "متوسط"
                : "صعب"
              : "",
          },
        }),
      }));
      if (name === "Difficulty") {
        setFormErrors((prev) => ({
          ...prev,
          Difficulty: value ? "" : `${t("difficulty")} ${t("is_required")}`,
          difficulty_translations_en: value
            ? ""
            : `${t("difficulty")} (${t("title_en")}) ${t("is_required")}`,
          difficulty_translations_ar: value
            ? ""
            : `${t("difficulty")} (${t("title_ar")}) ${t("is_required")}`,
        }));
      }
    },
    [t]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = {
      title_translations_en: formData.title_translations.en.trim()
        ? ""
        : `${t("title_en")} ${t("is_required")}`,
      title_translations_ar: formData.title_translations.ar.trim()
        ? ""
        : `${t("title_ar")} ${t("is_required")}`,
      short_description_translations_en:
        formData.short_description_translations.en.trim()
          ? ""
          : `${
              t("short_description_en") || `${t("short_description")} (EN)`
            } ${t("is_required")}`,
      short_description_translations_ar:
        formData.short_description_translations.ar.trim()
          ? ""
          : `${
              t("short_description_ar") || `${t("short_description")} (AR)`
            } ${t("is_required")}`,
      long_description_translations_en:
        formData.long_description_translations.en.trim()
          ? ""
          : `${t("long_description_en") || `${t("long_description")} (EN)`} ${t(
              "is_required"
            )}`,
      long_description_translations_ar:
        formData.long_description_translations.ar.trim()
          ? ""
          : `${t("long_description_ar") || `${t("long_description")} (AR)`} ${t(
              "is_required"
            )}`,
      difficulty_translations_en: formData.difficulty_translations.en.trim()
        ? ""
        : `${t("difficulty_en") || `${t("difficulty")} (EN)`} ${t(
            "is_required"
          )}`,
      difficulty_translations_ar: formData.difficulty_translations.ar.trim()
        ? ""
        : `${t("difficulty_ar") || `${t("difficulty")} (AR)`} ${t(
            "is_required"
          )}`,
      Title: formData.Title.trim() ? "" : `${t("title")} ${t("is_required")}`,
      ShortDescription: formData.ShortDescription.trim()
        ? ""
        : `${t("short_description")} ${t("is_required")}`,
      LongDescription: formData.LongDescription.trim()
        ? ""
        : `${t("long_description")} ${t("is_required")}`,
      TimeLimit:
        formData.TimeLimit &&
        !isNaN(formData.TimeLimit) &&
        parseInt(formData.TimeLimit) > 0
          ? ""
          : `${t("time_limit")} ${t("is_required")}`,
      Difficulty: formData.Difficulty
        ? ""
        : `${t("difficulty")} ${t("is_required")}`,
      XPReward:
        formData.XPReward &&
        !isNaN(formData.XPReward) &&
        parseInt(formData.XPReward) > 0
          ? ""
          : `${t("xp_reward")} ${t("is_required")}`,
      ExtraXP:
        formData.ExtraXP &&
        !isNaN(formData.ExtraXP) &&
        parseInt(formData.ExtraXP) >= 0
          ? ""
          : `${t("extra_xp")} ${t("is_required")}`,
    };
    setFormErrors(errors);

    if (Object.values(errors).some((error) => error)) {
      return;
    }

    try {
      const projectData = {
        ...formData,
        TimeLimit: parseInt(formData.TimeLimit) || 0,
        XPReward: parseInt(formData.XPReward) || 0,
        ExtraXP: parseInt(formData.ExtraXP) || 0,
        framework_id: formData.framework_id
          ? parseInt(formData.framework_id)
          : null,
        programming_language_id: formData.programming_language_id
          ? parseInt(formData.programming_language_id)
          : null,
        platform_id: formData.platform_id
          ? parseInt(formData.platform_id)
          : null,
      };
      await dispatch(addProject(projectData)).unwrap();
      setFormData({
        title_translations: { en: "", ar: "" },
        short_description_translations: { en: "", ar: "" },
        long_description_translations: { en: "", ar: "" },
        difficulty_translations: { en: "", ar: "" },
        Title: "",
        ShortDescription: "",
        LongDescription: "",
        TimeLimit: "",
        Difficulty: "",
        XPReward: "",
        ExtraXP: "",
        framework_id: "",
        programming_language_id: "",
        platform_id: "",
      });
    } catch (error) {
      console.error("Submission error:", error);
    }
  };

  const handleCancel = () => {
    navigate("/projects");
  };

  if (
    isLoading &&
    platforms.length === 0 &&
    frameworks.length === 0 &&
    languages.length === 0
  ) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          background: `linear-gradient(
      to to,
      #003266 0%,
      #001f3f 30%,
      #000e28 70%,
      #001632 100%
    )`,
        }}
      >
        <CircularProgress sx={{ color: "#60A5FA" }} />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        background: `linear-gradient(
      to to,
      #003266 0%,
      #001f3f 30%,
      #000e28 70%,
      #001632 100%
    )`,
        minHeight: "100vh",
      }}
    >
      <Box sx={{ textAlign: "center", mb: 4, pt: "90px" }}>
        <Typography
          variant="h3"
          component="h1"
          sx={{ fontWeight: "bold", color: "#F3F4F6" }}
        >
          {t("add_new_project")}
        </Typography>
        <Typography variant="body1" color="#D1D5DB" sx={{ mt: 1 }}>
          {t("update_project_details")}
        </Typography>
      </Box>
      <Box
        sx={{
          p: 3,
          maxWidth: 600,
          marginX: "auto",
          backgroundColor: "transparent",
          borderRadius: 2,
        }}
      >
        <Card
          sx={{
            backgroundColor: "#374151",
            padding: 3,
            borderRadius: 2,
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)",
            width: { xs: "100%", sm: "80%", md: "600px" },
            maxWidth: "600px",
          }}
        >
          <CardContent>
            {isLoading &&
            platforms.length === 0 &&
            frameworks.length === 0 &&
            languages.length === 0 ? (
              <Box sx={{ display: "flex", justifyContent: "center" }}>
                <CircularProgress sx={{ color: "#60A5FA" }} />
              </Box>
            ) : (
              <form onSubmit={handleSubmit}>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label={t("title")}
                      name="Title"
                      value={formData.Title}
                      onChange={handleTextChange}
                      required
                      error={!!formErrors.Title}
                      helperText={formErrors.Title}
                      InputLabelProps={{ style: { color: "#F3F4F6" } }}
                      InputProps={{
                        style: { color: "#F3F4F6", backgroundColor: "#2D3748" },
                        readOnly: false,
                        disabled: false,
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": { borderColor: "#4B5563" },
                          "&:hover fieldset": { borderColor: "#60A5FA" },
                          "&.Mui-focused fieldset": { borderColor: "#60A5FA" },
                        },
                        // zIndex: 1000,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label={t("title_en")}
                      name="title_translations.en"
                      value={formData.title_translations.en}
                      onChange={handleTextChange}
                      required
                      error={!!formErrors.title_translations_en}
                      helperText={formErrors.title_translations_en}
                      InputLabelProps={{ style: { color: "#F3F4F6" } }}
                      InputProps={{
                        style: { color: "#F3F4F6", backgroundColor: "#2D3748" },
                        readOnly: false,
                        disabled: false,
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": { borderColor: "#4B5563" },
                          "&:hover fieldset": { borderColor: "#60A5FA" },
                          "&.Mui-focused fieldset": { borderColor: "#60A5FA" },
                        },
                        // zIndex: 1000,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label={t("title_ar")}
                      name="title_translations.ar"
                      value={formData.title_translations.ar}
                      onChange={handleTextChange}
                      required
                      error={!!formErrors.title_translations_ar}
                      helperText={formErrors.title_translations_ar}
                      InputLabelProps={{ style: { color: "#F3F4F6" } }}
                      InputProps={{
                        style: { color: "#F3F4F6", backgroundColor: "#2D3748" },
                        readOnly: false,
                        disabled: false,
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": { borderColor: "#4B5563" },
                          "&:hover fieldset": { borderColor: "#60A5FA" },
                          "&.Mui-focused fieldset": { borderColor: "#60A5FA" },
                        },
                        // zIndex: 1000,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label={t("short_description")}
                      name="ShortDescription"
                      value={formData.ShortDescription}
                      onChange={handleTextChange}
                      required
                      error={!!formErrors.ShortDescription}
                      helperText={formErrors.ShortDescription}
                      InputLabelProps={{ style: { color: "#F3F4F6" } }}
                      InputProps={{
                        style: { color: "#F3F4F6", backgroundColor: "#2D3748" },
                        readOnly: false,
                        disabled: false,
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": { borderColor: "#4B5563" },
                          "&:hover fieldset": { borderColor: "#60A5FA" },
                          "&.Mui-focused fieldset": { borderColor: "#60A5FA" },
                        },
                        // zIndex: 1000,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label={
                        t("short_description_en") ||
                        `${t("short_description")} (EN)`
                      }
                      name="short_description_translations.en"
                      value={formData.short_description_translations.en}
                      onChange={handleTextChange}
                      required
                      error={!!formErrors.short_description_translations_en}
                      helperText={formErrors.short_description_translations_en}
                      InputLabelProps={{ style: { color: "#F3F4F6" } }}
                      InputProps={{
                        style: { color: "#F3F4F6", backgroundColor: "#2D3748" },
                        readOnly: false,
                        disabled: false,
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": { borderColor: "#4B5563" },
                          "&:hover fieldset": { borderColor: "#60A5FA" },
                          "&.Mui-focused fieldset": { borderColor: "#60A5FA" },
                        },
                        // zIndex: 1000,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label={
                        t("short_description_ar") ||
                        `${t("short_description")} (AR)`
                      }
                      name="short_description_translations.ar"
                      value={formData.short_description_translations.ar}
                      onChange={handleTextChange}
                      required
                      error={!!formErrors.short_description_translations_ar}
                      helperText={formErrors.short_description_translations_ar}
                      InputLabelProps={{ style: { color: "#F3F4F6" } }}
                      InputProps={{
                        style: { color: "#F3F4F6", backgroundColor: "#2D3748" },
                        readOnly: false,
                        disabled: false,
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": { borderColor: "#4B5563" },
                          "&:hover fieldset": { borderColor: "#60A5FA" },
                          "&.Mui-focused fieldset": { borderColor: "#60A5FA" },
                        },
                        // zIndex: 1000,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label={t("long_description")}
                      name="LongDescription"
                      value={formData.LongDescription}
                      onChange={handleTextChange}
                      required
                      multiline
                      rows={4}
                      error={!!formErrors.LongDescription}
                      helperText={formErrors.LongDescription}
                      InputLabelProps={{ style: { color: "#F3F4F6" } }}
                      InputProps={{
                        style: { color: "#F3F4F6", backgroundColor: "#2D3748" },
                        readOnly: false,
                        disabled: false,
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": { borderColor: "#4B5563" },
                          "&:hover fieldset": { borderColor: "#60A5FA" },
                          "&.Mui-focused fieldset": { borderColor: "#60A5FA" },
                        },
                        // zIndex: 1000,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label={
                        t("long_description_en") ||
                        `${t("long_description")} (EN)`
                      }
                      name="long_description_translations.en"
                      value={formData.long_description_translations.en}
                      onChange={handleTextChange}
                      required
                      multiline
                      rows={4}
                      error={!!formErrors.long_description_translations_en}
                      helperText={formErrors.long_description_translations_en}
                      InputLabelProps={{ style: { color: "#F3F4F6" } }}
                      InputProps={{
                        style: { color: "#F3F4F6", backgroundColor: "#2D3748" },
                        readOnly: false,
                        disabled: false,
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": { borderColor: "#4B5563" },
                          "&:hover fieldset": { borderColor: "#60A5FA" },
                          "&.Mui-focused fieldset": { borderColor: "#60A5FA" },
                        },
                        // zIndex: 1000,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label={
                        t("long_description_ar") ||
                        `${t("long_description")} (AR)`
                      }
                      name="long_description_translations.ar"
                      value={formData.long_description_translations.ar}
                      onChange={handleTextChange}
                      required
                      multiline
                      rows={4}
                      error={!!formErrors.long_description_translations_ar}
                      helperText={formErrors.long_description_translations_ar}
                      InputLabelProps={{ style: { color: "#F3F4F6" } }}
                      InputProps={{
                        style: { color: "#F3F4F6", backgroundColor: "#2D3748" },
                        readOnly: false,
                        disabled: false,
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": { borderColor: "#4B5563" },
                          "&:hover fieldset": { borderColor: "#60A5FA" },
                          "&.Mui-focused fieldset": { borderColor: "#60A5FA" },
                        },
                        // zIndex: 1000,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label={t("time_limit")}
                      name="TimeLimit"
                      type="number"
                      value={formData.TimeLimit}
                      onChange={handleTextChange}
                      required
                      error={!!formErrors.TimeLimit}
                      helperText={formErrors.TimeLimit}
                      InputLabelProps={{ style: { color: "#F3F4F6" } }}
                      InputProps={{
                        style: { color: "#F3F4F6", backgroundColor: "#2D3748" },
                        readOnly: false,
                        disabled: false,
                        inputProps: { min: 0 },
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": { borderColor: "#4B5563" },
                          "&:hover fieldset": { borderColor: "#60A5FA" },
                          "&.Mui-focused fieldset": { borderColor: "#60A5FA" },
                        },
                        // zIndex: 1000,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <FormControl fullWidth sx={{ backgroundColor: "#2D3748" }}>
                      <InputLabel sx={{ color: "#F3F4F6" }}>
                        {t("difficulty")}
                      </InputLabel>
                      <Select
                        name="Difficulty"
                        value={formData.Difficulty}
                        onChange={handleSelectChange("Difficulty")}
                        required
                        error={!!formErrors.Difficulty}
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
                      >
                        {difficulties.map((difficulty) => (
                          <MenuItem key={difficulty} value={difficulty}>
                            {difficulty.charAt(0).toUpperCase() +
                              difficulty.slice(1)}
                          </MenuItem>
                        ))}
                      </Select>
                      {formErrors.Difficulty && (
                        <Typography
                          sx={{
                            color: "#EF4444",
                            fontSize: "0.75rem",
                            mt: 0.5,
                          }}
                        >
                          {formErrors.Difficulty}
                        </Typography>
                      )}
                    </FormControl>
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label={t("difficulty_en") || `${t("difficulty")} (EN)`}
                      name="difficulty_translations.en"
                      value={formData.difficulty_translations.en}
                      onChange={handleTextChange}
                      required
                      error={!!formErrors.difficulty_translations_en}
                      helperText={formErrors.difficulty_translations_en}
                      InputLabelProps={{ style: { color: "#F3F4F6" } }}
                      InputProps={{
                        style: { color: "#F3F4F6", backgroundColor: "#2D3748" },
                        readOnly: false,
                        disabled: false,
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": { borderColor: "#4B5563" },
                          "&:hover fieldset": { borderColor: "#60A5FA" },
                          "&.Mui-focused fieldset": { borderColor: "#60A5FA" },
                        },
                        // zIndex: 1000,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label={t("difficulty_ar") || `${t("difficulty")} (AR)`}
                      name="difficulty_translations.ar"
                      value={formData.difficulty_translations.ar}
                      onChange={handleTextChange}
                      required
                      error={!!formErrors.difficulty_translations_ar}
                      helperText={formErrors.difficulty_translations_ar}
                      InputLabelProps={{ style: { color: "#F3F4F6" } }}
                      InputProps={{
                        style: { color: "#F3F4F6", backgroundColor: "#2D3748" },
                        readOnly: false,
                        disabled: false,
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": { borderColor: "#4B5563" },
                          "&:hover fieldset": { borderColor: "#60A5FA" },
                          "&.Mui-focused fieldset": { borderColor: "#60A5FA" },
                        },
                        // zIndex: 1000,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label={t("xp_reward")}
                      name="XPReward"
                      type="number"
                      value={formData.XPReward}
                      onChange={handleTextChange}
                      required
                      error={!!formErrors.XPReward}
                      helperText={formErrors.XPReward}
                      InputLabelProps={{ style: { color: "#F3F4F6" } }}
                      InputProps={{
                        style: { color: "#F3F4F6", backgroundColor: "#2D3748" },
                        readOnly: false,
                        disabled: false,
                        inputProps: { min: 0 },
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": { borderColor: "#4B5563" },
                          "&:hover fieldset": { borderColor: "#60A5FA" },
                          "&.Mui-focused fieldset": { borderColor: "#60A5FA" },
                        },
                        // zIndex: 1000,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label={t("extra_xp")}
                      name="ExtraXP"
                      type="number"
                      value={formData.ExtraXP}
                      onChange={handleTextChange}
                      error={!!formErrors.ExtraXP}
                      helperText={formErrors.ExtraXP}
                      InputLabelProps={{ style: { color: "#F3F4F6" } }}
                      InputProps={{
                        style: { color: "#F3F4F6", backgroundColor: "#2D3748" },
                        readOnly: false,
                        disabled: false,
                        inputProps: { min: 0 },
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": { borderColor: "#4B5563" },
                          "&:hover fieldset": { borderColor: "#60A5FA" },
                          "&.Mui-focused fieldset": { borderColor: "#60A5FA" },
                        },
                        // zIndex: 1000,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <FormControl fullWidth sx={{ backgroundColor: "#2D3748" }}>
                      <InputLabel sx={{ color: "#F3F4F6" }}>
                        {t("framework")}
                      </InputLabel>
                      <Select
                        name="framework_id"
                        value={formData.framework_id}
                        onChange={handleSelectChange("framework_id")}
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
                      >
                        <MenuItem value="">
                          <em>{t("none")}</em>
                        </MenuItem>
                        {frameworks.map((framework) => (
                          <MenuItem key={framework.id} value={framework.id}>
                            {framework.title}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12}>
                    <FormControl fullWidth sx={{ backgroundColor: "#2D3748" }}>
                      <InputLabel sx={{ color: "#F3F4F6" }}>
                        {t("programming_language")}
                      </InputLabel>
                      <Select
                        name="programming_language_id"
                        value={formData.programming_language_id}
                        onChange={handleSelectChange("programming_language_id")}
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
                      >
                        <MenuItem value="">
                          <em>{t("none")}</em>
                        </MenuItem>
                        {languages.map((language) => (
                          <MenuItem key={language.id} value={language.id}>
                            {language.Title}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12}>
                    <FormControl fullWidth sx={{ backgroundColor: "#2D3748" }}>
                      <InputLabel sx={{ color: "#F3F4F6" }}>
                        {t("platform")}
                      </InputLabel>
                      <Select
                        name="platform_id"
                        value={formData.platform_id}
                        onChange={handleSelectChange("platform_id")}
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
                      >
                        <MenuItem value="">
                          <em>{t("none")}</em>
                        </MenuItem>
                        {platforms.map((platform) => (
                          <MenuItem key={platform.id} value={platform.id}>
                            {platform.Title}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      onClick={() => console.log("Current formData:", formData)}
                      sx={{
                        mt: 2,
                        color: "#F3F4F6",
                        backgroundColor: "#4B5563",
                      }}
                    >
                      {t("log_form_data") || "Log Form Data"}
                    </Button>
                  </Grid>
                  <Grid item xs={12}>
                    <Box sx={{ display: "flex", gap: 2 }}>
                      <StyledButton
                        type="submit"
                        variant="contained"
                        disabled={
                          isLoading ||
                          Object.values(formErrors).some((error) => error)
                        }
                        sx={{
                          backgroundColor: "#2563EB",
                          color: "#F3F4F6",
                          flex: 1,
                        }}
                      >
                        {isLoading ? (
                          <CircularProgress
                            size={24}
                            sx={{ color: "#F3F4F6" }}
                          />
                        ) : (
                          t("add_project")
                        )}
                      </StyledButton>
                      <StyledButton
                        variant="outlined"
                        onClick={handleCancel}
                        sx={{
                          borderColor: "#4B5563",
                          color: "#F3F4F6",
                          flex: 1,
                        }}
                      >
                        {t("cancel")}
                      </StyledButton>
                    </Box>
                  </Grid>
                </Grid>
              </form>
            )}
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default AddNewProject;
