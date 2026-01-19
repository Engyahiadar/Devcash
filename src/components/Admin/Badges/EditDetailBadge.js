import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Typography,
  TextField,
  Button,
  CircularProgress,
  styled,
} from "@mui/material";
import {
  fetchBadgeById,
  updateBadge,
  clearError,
  clearSuccessMessage,
} from "../../Store/slices/authSlice";
import { useTranslation } from "react-i18next";

const StyledButton = styled(Button)(() => ({
  py: 1.5,
  fontWeight: "bold",
  "&:hover": { backgroundColor: "#059669" },
}));

// Reusable page gradient (fallback + gradient image)
const pageGradient = {
  backgroundColor: "#000e28", // fallback
  backgroundImage:
    "linear-gradient(to top, #003266 0%, #001f3f 30%, #000e28 70%, #001632 100%)",
  backgroundRepeat: "no-repeat",
  backgroundAttachment: "fixed",
  backgroundSize: "cover",
  minHeight: "100vh",
};

const EditDetailBadge = ({ setAlert }) => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { isLoading, error, successMessage, selectedBadge } = useSelector(
    (state) => state.auth
  );
  const isAdmin = localStorage.getItem("isAdmin") === "true";

  const [formData, setFormData] = useState({
    Title: "",
    Icon: null,
    Criteria: "",
    title_translations: { en: "", ar: "" },
    criteria_translations: { en: "", ar: "" },
  });

  const [formErrors, setFormErrors] = useState({
    Title: "",
    Icon: "",
    Criteria: "",
    title_en: "",
    title_ar: "",
    criteria_en: "",
    criteria_ar: "",
  });

  // Guard: admin only
  useEffect(() => {
    if (!isAdmin) {
      setAlert({ open: true, severity: "error", message: t("access_denied") });
      navigate("/dashboard");
    }
  }, [isAdmin, navigate, setAlert, t]);

  // Load badge
  useEffect(() => {
    dispatch(fetchBadgeById(id));
  }, [dispatch, id]);

  // Prefill
  useEffect(() => {
    if (selectedBadge) {
      setFormData({
        Title: selectedBadge.Title || "",
        Icon: null,
        Criteria: selectedBadge.Criteria || "",
        title_translations: {
          en: selectedBadge.title_translations?.en || selectedBadge.Title || "",
          ar: selectedBadge.title_translations?.ar || selectedBadge.Title || "",
        },
        criteria_translations: {
          en:
            selectedBadge.criteria_translations?.en ||
            selectedBadge.Criteria ||
            "",
          ar:
            selectedBadge.criteria_translations?.ar ||
            selectedBadge.Criteria ||
            "",
        },
      });
    }
  }, [selectedBadge]);

  // Alerts
  useEffect(() => {
    if (error) {
      let serverErrors = {};
      if (typeof error === "object" && error !== null) {
        serverErrors = {
          Title: error.Title?.[0] || "",
          Icon: error.Icon?.[0] || "",
          Criteria: error.Criteria?.[0] || "",
          title_en: error["title_translations.en"]?.[0] || "",
          title_ar: error["title_translations.ar"]?.[0] || "",
          criteria_en: error["criteria_translations.en"]?.[0] || "",
          criteria_ar: error["criteria_translations.ar"]?.[0] || "",
        };
      }
      setFormErrors((p) => ({ ...p, ...serverErrors }));
      setAlert({
        open: true,
        severity: "error",
        message:
          Object.values(serverErrors).filter(Boolean).join(", ") ||
          error.message ||
          t("failed_update_badge"),
      });
      setTimeout(() => dispatch(clearError()), 3000);
    }
    if (successMessage) {
      setAlert({ open: true, severity: "success", message: successMessage });
      setTimeout(() => {
        dispatch(clearSuccessMessage());
        navigate("/badges");
      }, 2000);
    }
  }, [error, successMessage, setAlert, dispatch, navigate, t]);

  // Handlers
  const handleTextChange = (e) => {
    const { name, value } = e.target;

    if (name === "Title" || name === "Criteria") {
      setFormData((p) => ({ ...p, [name]: value }));
      setFormErrors((p) => ({
        ...p,
        [name]: value.trim()
          ? ""
          : t("field_required", {
              field: t(name === "Title" ? "title" : "criteria"),
            }),
      }));
      return;
    }

    // name like: title_en / title_ar / criteria_en / criteria_ar
    const [field, lang] = name.split("_"); // field: title|criteria
    const targetField =
      field === "title" ? "title_translations" : "criteria_translations";

    setFormData((p) => ({
      ...p,
      [targetField]: {
        ...p[targetField],
        [lang]: value,
      },
    }));
    setFormErrors((p) => ({
      ...p,
      [name]: value.trim()
        ? ""
        : t("field_required_lang", {
            field: t(field),
            lang: lang.toUpperCase(),
          }),
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const validTypes = ["image/jpeg", "image/png", "image/gif"];
      const maxSize = 5 * 1024 * 1024;

      if (!validTypes.includes(file.type)) {
        setFormErrors((p) => ({ ...p, Icon: t("icon_invalid") }));
        return;
      }
      if (file.size > maxSize) {
        setFormErrors((p) => ({ ...p, Icon: t("icon_too_large") }));
        return;
      }
    }
    setFormData((p) => ({ ...p, Icon: file || null }));
    setFormErrors((p) => ({ ...p, Icon: file ? "" : "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let hasErrors = false;
    const nextErrors = { ...formErrors };

    if (!formData.Title.trim()) {
      nextErrors.Title = t("field_required", { field: t("title") });
      hasErrors = true;
    }
    if (!formData.Criteria.trim()) {
      nextErrors.Criteria = t("field_required", { field: t("criteria") });
      hasErrors = true;
    }
    if (!formData.title_translations.en.trim()) {
      nextErrors.title_en = t("field_required_lang", {
        field: t("title"),
        lang: "EN",
      });
      hasErrors = true;
    }
    if (!formData.title_translations.ar.trim()) {
      nextErrors.title_ar = t("field_required_lang", {
        field: t("title"),
        lang: "AR",
      });
      hasErrors = true;
    }
    if (!formData.criteria_translations.en.trim()) {
      nextErrors.criteria_en = t("field_required_lang", {
        field: t("criteria"),
        lang: "EN",
      });
      hasErrors = true;
    }
    if (!formData.criteria_translations.ar.trim()) {
      nextErrors.criteria_ar = t("field_required_lang", {
        field: t("criteria"),
        lang: "AR",
      });
      hasErrors = true;
    }

    setFormErrors(nextErrors);
    if (hasErrors) return;

    // pass raw object; your slice can build FormData if needed
    dispatch(updateBadge({ id, badgeData: formData }));
  };

  const handleCancel = () => navigate("/badges");

  // Fallback for image field name mismatch: Icon vs icon_url
  const currentIconSrc = selectedBadge?.Icon || selectedBadge?.icon_url || "";

  // Loading / error wrappers use the same page gradient so the UI matches
  if (isLoading && !selectedBadge) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          ...pageGradient,
        }}
      >
        <CircularProgress sx={{ color: "#10B981" }} />
      </Box>
    );
  }
  if (error && !selectedBadge) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          ...pageGradient,
        }}
      >
        <Typography sx={{ color: "#EF4444" }}>
          {t("error")}: {String(error)}
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      dir={i18n.dir()}
      sx={{
        ...pageGradient,
        pt: "90px",
        px: { xs: 2, sm: 4 },
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          maxWidth: 600,
          width: "100%",
          // slightly translucent card so the gradient shows through
          backgroundColor: "#f4f9ff",
          p: 4,
          borderRadius: 2,
          boxShadow: 4,
        }}
      >
        <Typography
          variant="h4"
          component="h1"
          sx={{
            fontWeight: "bold",
            color: "#000f2a",
            mb: 3,
            textAlign: "center",
          }}
        >
          {t("edit_badge")}
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label={t("badge_title")}
            name="Title"
            value={formData.Title}
            onChange={handleTextChange}
            error={!!formErrors.Title}
            helperText={formErrors.Title}
            sx={{ mb: 3 }}
          />

          <TextField
            fullWidth
            label={t("title_en")}
            name="title_en"
            value={formData.title_translations.en}
            onChange={handleTextChange}
            error={!!formErrors.title_en}
            helperText={formErrors.title_en}
            sx={{ mb: 3 }}
          />

          <TextField
            fullWidth
            label={t("title_ar")}
            name="title_ar"
            value={formData.title_translations.ar}
            onChange={handleTextChange}
            error={!!formErrors.title_ar}
            helperText={formErrors.title_ar}
            sx={{ mb: 3 }}
          />

          <TextField
            fullWidth
            label={t("criteria")}
            name="Criteria"
            value={formData.Criteria}
            onChange={handleTextChange}
            error={!!formErrors.Criteria}
            helperText={formErrors.Criteria}
            multiline
            rows={4}
            sx={{ mb: 3 }}
          />

          <TextField
            fullWidth
            label={t("criteria_en")}
            name="criteria_en"
            value={formData.criteria_translations.en}
            onChange={handleTextChange}
            error={!!formErrors.criteria_en}
            helperText={formErrors.criteria_en}
            multiline
            rows={4}
            sx={{ mb: 3 }}
          />

          <TextField
            fullWidth
            label={t("criteria_ar")}
            name="criteria_ar"
            value={formData.criteria_translations.ar}
            onChange={handleTextChange}
            error={!!formErrors.criteria_ar}
            helperText={formErrors.criteria_ar}
            multiline
            rows={4}
            sx={{ mb: 3 }}
          />

          <Box sx={{ mb: 3 }}>
            <Typography sx={{ color: "#D1D5DB", mb: 1 }}>
              {t("badge_icon")}
            </Typography>

            {currentIconSrc ? (
              <Box sx={{ mb: 2 }}>
                <Typography sx={{ color: "#D1D5DB" }}>
                  {t("current_icon")}
                </Typography>
                <img
                  src={currentIconSrc}
                  alt="badge icon"
                  style={{ maxWidth: 100, borderRadius: 4 }}
                />
              </Box>
            ) : null}

            <input
              type="file"
              name="Icon"
              accept="image/*"
              onChange={handleFileChange}
              style={{
                color: "#F3F4F6",
                width: "100%",
                padding: 8,
                backgroundColor: "#4B5563",
                borderRadius: 4,
                border: `1px solid ${formErrors.Icon ? "#EF4444" : "#6B7280"}`,
              }}
            />
            {formErrors.Icon ? (
              <Typography
                sx={{ color: "#EF4444", fontSize: "0.75rem", mt: 0.5 }}
              >
                {formErrors.Icon}
              </Typography>
            ) : null}

            {formData.Icon ? (
              <Box sx={{ mt: 1 }}>
                <Typography sx={{ color: "#D1D5DB" }}>
                  {t("selected_file")}: {formData.Icon.name}
                </Typography>
                <img
                  src={URL.createObjectURL(formData.Icon)}
                  alt="preview"
                  style={{ maxWidth: 100, marginTop: 8 }}
                />
              </Box>
            ) : null}
          </Box>

          <Box sx={{ display: "flex", gap: 2 }}>
            <StyledButton
              type="submit"
              variant="contained"
              disabled={
                isLoading ||
                !!formErrors.Title ||
                !!formErrors.Criteria ||
                !!formErrors.title_en ||
                !!formErrors.title_ar ||
                !!formErrors.criteria_en ||
                !!formErrors.criteria_ar
              }
              sx={{ backgroundColor: "#10B981", color: "#F3F4F6", flex: 1 }}
            >
              {isLoading ? (
                <CircularProgress size={24} sx={{ color: "#F3F4F6" }} />
              ) : (
                t("update_badge")
              )}
            </StyledButton>

            <StyledButton
              variant="outlined"
              onClick={handleCancel}
              sx={{ borderColor: "#6B7280", color: "#00112c", flex: 1 }}
            >
              {t("cancel")}
            </StyledButton>
          </Box>
        </form>
      </Box>
    </Box>
  );
};

export default EditDetailBadge;
