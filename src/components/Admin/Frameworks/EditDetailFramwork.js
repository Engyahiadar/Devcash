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
  fetchFramworkById,
  updateFramework,
  clearError,
  clearSuccessMessage,
} from "../../Store/slices/authSlice";
import { useTranslation } from "react-i18next";

const StyledButton = styled(Button)(() => ({
  py: 1.5,
  fontWeight: "bold",
  "&:hover": { backgroundColor: "#059669" },
}));

const EditFramework = ({ setAlert }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { isLoading, error, successMessage, selectedFramework } = useSelector(
    (state) => state.auth
  );
  const isAdmin = localStorage.getItem("isAdmin") === "true";

  const [formData, setFormData] = useState({
    title: "",
    Icon: null,
    title_translations: { en: "", ar: "" },
  });
  const [formErrors, setFormErrors] = useState({
    title: "",
    Icon: "",
    title_translations_en: "",
    title_translations_ar: "",
  });
  const [existingIconUrl, setExistingIconUrl] = useState("");

  useEffect(() => {
    if (isAdmin) dispatch(fetchFramworkById(id));
  }, [dispatch, id, isAdmin]);

  useEffect(() => {
    if (selectedFramework) {
      setFormData({
        title: selectedFramework.title || selectedFramework.Title || "",
        Icon: null,
        title_translations: {
          en: selectedFramework.title_translations?.en || "",
          ar: selectedFramework.title_translations?.ar || "",
        },
      });
      setExistingIconUrl(selectedFramework.Icon || "");
    }
  }, [selectedFramework]);

  useEffect(() => {
    if (!isAdmin) {
      setAlert({ open: true, severity: "error", message: t("access_denied") });
      navigate("/dashboard");
    }
  }, [isAdmin, navigate, setAlert, t]);

  useEffect(() => {
    if (error) {
      if (typeof error === "object" && error !== null) {
        const serverErrors = {
          title: error.title?.[0] || error.Title?.[0] || "",
          Icon: error.Icon?.[0] || "",
          title_translations_en: error["title_translations.en"]?.[0] || "",
          title_translations_ar: error["title_translations.ar"]?.[0] || "",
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
            t("failed_update_framework"),
        });
      } else setAlert({ open: true, severity: "error", message: error });
      setTimeout(() => dispatch(clearError()), 3000);
    }
    if (successMessage) {
      setAlert({ open: true, severity: "success", message: successMessage });
      setTimeout(() => {
        dispatch(clearSuccessMessage());
        navigate("/frameworks");
      }, 2000);
    }
  }, [error, successMessage, setAlert, dispatch, navigate, t]);

  const handleTextChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("title_translations.")) {
      const lang = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        title_translations: { ...prev.title_translations, [lang]: value },
      }));
      setFormErrors((prev) => ({
        ...prev,
        [`title_translations_${lang}`]: value.trim()
          ? ""
          : t("title_translation_required", { lang }),
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
      setFormErrors((prev) => ({
        ...prev,
        [name]: value.trim() ? "" : t("is_required"),
      }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validTypes = ["image/jpeg", "image/png", "image/gif"];
      const maxSize = 5 * 1024 * 1024;
      if (!validTypes.includes(file.type)) {
        setFormErrors((prev) => ({ ...prev, Icon: t("icon_invalid") }));
        return;
      }
      if (file.size > maxSize) {
        setFormErrors((prev) => ({ ...prev, Icon: t("icon_too_large") }));
        return;
      }
    }
    setFormData((prev) => ({ ...prev, Icon: file }));
    setFormErrors((prev) => ({ ...prev, Icon: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let hasErrors = false;
    const newErrors = {
      title: "",
      Icon: "",
      title_translations_en: "",
      title_translations_ar: "",
    };

    if (!formData.title.trim()) {
      newErrors.title = t("is_required");
      hasErrors = true;
    }
    if (!formData.Icon && !existingIconUrl) {
      newErrors.Icon = t("icon_required");
      hasErrors = true;
    }
    if (!formData.title_translations.en.trim()) {
      newErrors.title_translations_en = t("title_translation_required", {
        lang: "EN",
      });
      hasErrors = true;
    }
    if (!formData.title_translations.ar.trim()) {
      newErrors.title_translations_ar = t("title_translation_required", {
        lang: "AR",
      });
      hasErrors = true;
    }

    setFormErrors(newErrors);
    if (!hasErrors) dispatch(updateFramework({ id, frameworkData: formData }));
  };

  const handleCancel = () => navigate("/frameworks");

  return (
    <Box
      sx={{
        position: "relative",
        isolation: "isolate",
        minHeight: "100svh",
        pt: "90px",
        px: { xs: 2, sm: 4 },
        overflowX: "hidden",
        overflowY: "auto",
      }}
    >
      {/* Fixed gradient background layer (exact colors) */}
      <Box
        aria-hidden
        sx={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          backgroundColor: "#000e28",
          backgroundImage:
            "linear-gradient(to top, #003266 0%, #001f3f 30%, #000e28 70%, #001632 100%)",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
        }}
      />

      {/* Content layer */}
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            maxWidth: 600,
            width: "100%",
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
              color: "#00122d",
              mb: 3,
              textAlign: "center",
            }}
          >
            {t("edit_framework")}
          </Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label={t("framework_title")}
              name="title"
              value={formData.title}
              onChange={handleTextChange}
              error={!!formErrors.title}
              helperText={formErrors.title}
              sx={{ mb: 3 }}
            />
            <TextField
              fullWidth
              label={t("title_translation_en")}
              name="title_translations.en"
              value={formData.title_translations.en}
              onChange={handleTextChange}
              error={!!formErrors.title_translations_en}
              helperText={formErrors.title_translations_en}
              sx={{ mb: 3 }}
            />
            <TextField
              fullWidth
              label={t("title_translation_ar")}
              name="title_translations.ar"
              value={formData.title_translations.ar}
              onChange={handleTextChange}
              error={!!formErrors.title_translations_ar}
              helperText={formErrors.title_translations_ar}
              sx={{ mb: 3 }}
            />
            <Box sx={{ mb: 3 }}>
              <Typography sx={{ color: "#D1D5DB", mb: 1 }}>
                {t("framework_icon")}
              </Typography>
              <input
                type="file"
                name="Icon"
                accept="image/*"
                onChange={handleFileChange}
                style={{
                  color: "#F3F4F6",
                  width: "100%",
                  padding: "8px",
                  backgroundColor: "#4B5563",
                  borderRadius: "4px",
                  border: `1px solid ${
                    formErrors.Icon ? "#EF4444" : "#6B7280"
                  }`,
                }}
              />
              {formErrors.Icon && (
                <Typography
                  sx={{ color: "#EF4444", fontSize: "0.75rem", mt: 0.5 }}
                >
                  {formErrors.Icon}
                </Typography>
              )}
              {(formData.Icon || existingIconUrl) && (
                <Box sx={{ mt: 1 }}>
                  <Typography sx={{ color: "#D1D5DB" }}>
                    {formData.Icon
                      ? `${t("selected")}: ${formData.Icon.name}`
                      : t("current_icon")}
                  </Typography>
                  <img
                    src={
                      formData.Icon
                        ? URL.createObjectURL(formData.Icon)
                        : existingIconUrl
                    }
                    alt="Framework Icon Preview"
                    style={{ maxWidth: "100px", marginTop: "8px" }}
                  />
                </Box>
              )}
            </Box>
            <Box sx={{ display: "flex", gap: 2 }}>
              <StyledButton
                type="submit"
                variant="contained"
                disabled={
                  isLoading ||
                  !!formErrors.title ||
                  !!formErrors.Icon ||
                  !!formErrors.title_translations_en ||
                  !!formErrors.title_translations_ar
                }
                sx={{ backgroundColor: "#10B981", color: "#F3F4F6", flex: 1 }}
              >
                {isLoading ? (
                  <CircularProgress size={24} sx={{ color: "#F3F4F6" }} />
                ) : (
                  t("update_framework")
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
    </Box>
  );
};

export default EditFramework;
