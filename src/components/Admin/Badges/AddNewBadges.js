// import React, { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import {
//   Box,
//   Typography,
//   TextField,
//   Button,
//   CircularProgress,
//   styled,
// } from "@mui/material";
// import {
//   addBadge,
//   clearError,
//   clearSuccessMessage,
// } from "../../Store/slices/authSlice";
// import { useTranslation } from "react-i18next";

// const StyledButton = styled(Button)(() => ({
//   py: 1.5,
//   fontWeight: "bold",
//   "&:hover": { backgroundColor: "#059669" },
// }));

// const AddNewBadge = ({ setAlert }) => {
//   const { t } = useTranslation();
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { isLoading, error, successMessage } = useSelector(
//     (state) => state.auth
//   );
//   const isAdmin = localStorage.getItem("isAdmin") === "true";

//   // Form state
//   const [formData, setFormData] = useState({
//     title_translations: { en: "", ar: "" },
//     criteria_translations: { en: "", ar: "" },
//     Icon: null,
//   });

//   const [formErrors, setFormErrors] = useState({
//     title_en: "",
//     title_ar: "",
//     criteria_en: "",
//     criteria_ar: "",
//     Icon: "",
//   });

//   // Redirect if not admin
//   useEffect(() => {
//     if (!isAdmin) {
//       setAlert({ open: true, severity: "error", message: t("access_denied") });
//       navigate("/dashboard");
//     }
//   }, [isAdmin, navigate, setAlert, t]);

//   // Handle success and error messages
//   useEffect(() => {
//     if (error) {
//       let serverErrors = {};
//       if (typeof error === "object" && error !== null) {
//         serverErrors = {
//           title_en: error["title_translations.en"]?.[0] || "",
//           title_ar: error["title_translations.ar"]?.[0] || "",
//           criteria_en: error["criteria_translations.en"]?.[0] || "",
//           criteria_ar: error["criteria_translations.ar"]?.[0] || "",
//           Icon: error.Icon?.[0] || "",
//         };
//       }
//       setFormErrors((prev) => ({ ...prev, ...serverErrors }));
//       setAlert({
//         open: true,
//         severity: "error",
//         message:
//           Object.values(serverErrors)
//             .filter((e) => e)
//             .join(", ") ||
//           error.message ||
//           t("failed_add_badge"),
//       });
//       setTimeout(() => dispatch(clearError()), 3000);
//     }
//     if (successMessage) {
//       setAlert({ open: true, severity: "success", message: successMessage });
//       setTimeout(() => {
//         dispatch(clearSuccessMessage());
//         navigate("/badges");
//       }, 2000);
//     }
//   }, [error, successMessage, setAlert, dispatch, navigate, t]);

//   // Handle text input changes
//   const handleTextChange = (e) => {
//     const { name, value } = e.target;
//     const [field, lang] = name.split("_");
//     const targetField =
//       field === "title" ? "title_translations" : "criteria_translations";
//     setFormData((prev) => ({
//       ...prev,
//       [targetField]: {
//         ...prev[targetField],
//         [lang]: value,
//       },
//     }));
//     setFormErrors((prev) => ({
//       ...prev,
//       [name]: value.trim()
//         ? ""
//         : `${t(field)} (${lang.toUpperCase()}) ${t("is_required")}`,
//     }));
//   };

//   // Handle file input change with validation
//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const validTypes = ["image/jpeg", "image/png", "image/gif"];
//       const maxSize = 5 * 1024 * 1024; // 5MB
//       if (!validTypes.includes(file.type)) {
//         setFormErrors((prev) => ({ ...prev, Icon: t("icon_invalid") }));
//         return;
//       }
//       if (file.size > maxSize) {
//         setFormErrors((prev) => ({ ...prev, Icon: t("icon_too_large") }));
//         return;
//       }
//     }
//     setFormData((prev) => ({ ...prev, Icon: file }));
//     setFormErrors((prev) => ({
//       ...prev,
//       Icon: file ? "" : t("icon_required"),
//     }));
//   };

//   // Handle form submission
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     let hasErrors = false;
//     const newErrors = {};

//     if (!formData.title_translations.en.trim()) {
//       newErrors.title_en = `${t("title")} (EN) ${t("is_required")}`;
//       hasErrors = true;
//     }
//     if (!formData.title_translations.ar.trim()) {
//       newErrors.title_ar = `${t("title")} (AR) ${t("is_required")}`;
//       hasErrors = true;
//     }
//     if (!formData.criteria_translations.en.trim()) {
//       newErrors.criteria_en = `${t("criteria")} (EN) ${t("is_required")}`;
//       hasErrors = true;
//     }
//     if (!formData.criteria_translations.ar.trim()) {
//       newErrors.criteria_ar = `${t("criteria")} (AR) ${t("is_required")}`;
//       hasErrors = true;
//     }
//     if (!formData.Icon) {
//       newErrors.Icon = t("icon_required");
//       hasErrors = true;
//     }

//     setFormErrors(newErrors);
//     if (!hasErrors) {
//       dispatch(addBadge(formData));
//     }
//   };

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         pt: "90px",
//         px: { xs: 2, sm: 4 },
//         backgroundColor: "#1F2937",
//         display: "flex",
//         justifyContent: "center",
//       }}
//     >
//       <Box
//         sx={{
//           maxWidth: 600,
//           width: "100%",
//           backgroundColor: "#374151",
//           p: 4,
//           borderRadius: 2,
//           boxShadow: 4,
//         }}
//       >
//         <Typography
//           variant="h4"
//           component="h1"
//           sx={{
//             fontWeight: "bold",
//             color: "#F3F4F6",
//             mb: 3,
//             textAlign: "center",
//           }}
//         >
//           {t("add_new_badge")}
//         </Typography>
//         <form onSubmit={handleSubmit}>
//           <TextField
//             fullWidth
//             label={t("title_en")}
//             name="title_en"
//             value={formData.title_translations.en}
//             onChange={handleTextChange}
//             error={!!formErrors.title_en}
//             helperText={formErrors.title_en}
//             sx={{ mb: 3 }}
//           />
//           <TextField
//             fullWidth
//             label={t("title_ar")}
//             name="title_ar"
//             value={formData.title_translations.ar}
//             onChange={handleTextChange}
//             error={!!formErrors.title_ar}
//             helperText={formErrors.title_ar}
//             sx={{ mb: 3 }}
//           />
//           <TextField
//             fullWidth
//             label={t("criteria_en")}
//             name="criteria_en"
//             value={formData.criteria_translations.en}
//             onChange={handleTextChange}
//             error={!!formErrors.criteria_en}
//             helperText={formErrors.criteria_en}
//             multiline
//             rows={4}
//             sx={{ mb: 3 }}
//           />
//           <TextField
//             fullWidth
//             label={t("criteria_ar")}
//             name="criteria_ar"
//             value={formData.criteria_translations.ar}
//             onChange={handleTextChange}
//             error={!!formErrors.criteria_ar}
//             helperText={formErrors.criteria_ar}
//             multiline
//             rows={4}
//             sx={{ mb: 3 }}
//           />
//           <Box sx={{ mb: 3 }}>
//             <Typography sx={{ color: "#D1D5DB", mb: 1 }}>
//               {t("badge_icon")}
//             </Typography>
//             <input
//               type="file"
//               name="Icon"
//               accept="image/*"
//               onChange={handleFileChange}
//               style={{ width: "100%", padding: "8px" }}
//             />
//             {formErrors.Icon && (
//               <Typography
//                 sx={{ color: "#EF4444", fontSize: "0.75rem", mt: 0.5 }}
//               >
//                 {formErrors.Icon}
//               </Typography>
//             )}
//           </Box>
//           <Box sx={{ display: "flex", gap: 2 }}>
//             <StyledButton
//               type="submit"
//               variant="contained"
//               disabled={isLoading || Object.values(formErrors).some((e) => e)}
//               sx={{ backgroundColor: "#10B981", color: "#F3F4F6", flex: 1 }}
//             >
//               {isLoading ? (
//                 <CircularProgress size={24} sx={{ color: "#F3F4F6" }} />
//               ) : (
//                 t("add_badge")
//               )}
//             </StyledButton>
//             <StyledButton
//               variant="outlined"
//               onClick={() => navigate("/badges")}
//               sx={{ borderColor: "#6B7280", color: "#F3F4F6", flex: 1 }}
//             >
//               {t("cancel")}
//             </StyledButton>
//           </Box>
//         </form>
//       </Box>
//     </Box>
//   );
// };

// export default AddNewBadge;

import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  TextField,
  Button,
  CircularProgress,
  styled,
} from "@mui/material";
import {
  addBadge,
  clearError,
  clearSuccessMessage,
} from "../../Store/slices/authSlice";
import { useTranslation } from "react-i18next";

const StyledButton = styled(Button)(({ theme }) => ({
  py: 1.5,
  fontWeight: "bold",
  "&:hover": { backgroundColor: "#059669" },
}));

const AddNewBadge = ({ setAlert }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { isLoading, error, successMessage } = useSelector(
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
    if (error) {
      if (typeof error === "object" && error !== null) {
        const serverErrors = {
          Title: error.Title?.[0] || "",
          Icon: error.Icon?.[0] || "",
          Criteria: error.Criteria?.[0] || "",
          title_en: error["title_translations.en"]?.[0] || "",
          title_ar: error["title_translations.ar"]?.[0] || "",
          criteria_en: error["criteria_translations.en"]?.[0] || "",
          criteria_ar: error["criteria_translations.ar"]?.[0] || "",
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
            t("failed_add_badge"),
        });
      } else {
        setAlert({ open: true, severity: "error", message: error });
      }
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

  const handleTextChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("title_") || name.startsWith("criteria_")) {
      const [field, lang] = name.split("_");
      const targetField =
        field === "title" ? "title_translations" : "criteria_translations";
      setFormData((prev) => ({
        ...prev,
        [targetField]: { ...prev[targetField], [lang]: value },
      }));
      setFormErrors((prev) => ({
        ...prev,
        [name]: value.trim()
          ? ""
          : `${t(field)} (${lang.toUpperCase()}) ${t("is_required")}`,
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
      setFormErrors((prev) => ({
        ...prev,
        [name]: value.trim() ? "" : `${t(name)} ${t("is_required")}`,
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
    setFormErrors((prev) => ({
      ...prev,
      Icon: file ? "" : t("icon_required"),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let hasErrors = false;
    const newErrors = {
      Title: "",
      Icon: "",
      Criteria: "",
      title_en: "",
      title_ar: "",
      criteria_en: "",
      criteria_ar: "",
    };
    if (!formData.Title.trim()) {
      newErrors.Title = t("title_placeholder") + " " + t("is_required");
      hasErrors = true;
    }
    if (!formData.Icon) {
      newErrors.Icon = t("icon_required");
      hasErrors = true;
    }
    if (!formData.Criteria.trim()) {
      newErrors.Criteria = t("criteria_placeholder") + " " + t("is_required");
      hasErrors = true;
    }
    if (!formData.title_translations.en.trim()) {
      newErrors.title_en = t("title_en_placeholder") + " " + t("is_required");
      hasErrors = true;
    }
    if (!formData.title_translations.ar.trim()) {
      newErrors.title_ar = t("title_ar_placeholder") + " " + t("is_required");
      hasErrors = true;
    }
    if (!formData.criteria_translations.en.trim()) {
      newErrors.criteria_en =
        t("criteria_en_placeholder") + " " + t("is_required");
      hasErrors = true;
    }
    if (!formData.criteria_translations.ar.trim()) {
      newErrors.criteria_ar =
        t("criteria_ar_placeholder") + " " + t("is_required");
      hasErrors = true;
    }
    setFormErrors(newErrors);
    if (!hasErrors) {
      dispatch(addBadge(formData));
    }
  };

  const handleCancel = () => {
    navigate("/badges");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        pt: "90px",
        px: { xs: 2, sm: 4 },
        background: `linear-gradient(
      to to,
      #003266 0%,
      #001f3f 30%,
      #000e28 70%,
      #001632 100%
    )`,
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
            color: "#00122e",
            mb: 3,
            textAlign: "center",
          }}
        >
          {t("add_new_badge")}
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label={t("badge_title")}
            placeholder={t("title_placeholder")}
            name="Title"
            value={formData.Title}
            onChange={handleTextChange}
            error={!!formErrors.Title}
            helperText={formErrors.Title}
            sx={{ mb: 3, "& .MuiInputBase-input": { color: "#F3F4F6" } }}
          />
          <TextField
            fullWidth
            label={t("title_en_label")}
            placeholder={t("title_en_placeholder")}
            name="title_en"
            value={formData.title_translations.en}
            onChange={handleTextChange}
            error={!!formErrors.title_en}
            helperText={formErrors.title_en}
            sx={{ mb: 3, "& .MuiInputBase-input": { color: "#F3F4F6" } }}
          />
          <TextField
            fullWidth
            label={t("title_ar_label")}
            placeholder={t("title_ar_placeholder")}
            name="title_ar"
            value={formData.title_translations.ar}
            onChange={handleTextChange}
            error={!!formErrors.title_ar}
            helperText={formErrors.title_ar}
            sx={{ mb: 3, "& .MuiInputBase-input": { color: "#F3F4F6" } }}
          />
          <TextField
            fullWidth
            label={t("criteria")}
            placeholder={t("criteria_placeholder")}
            name="Criteria"
            value={formData.Criteria}
            onChange={handleTextChange}
            error={!!formErrors.Criteria}
            helperText={formErrors.Criteria}
            multiline
            rows={4}
            sx={{ mb: 3, "& .MuiInputBase-input": { color: "#F3F4F6" } }}
          />
          <TextField
            fullWidth
            label={t("criteria_en")}
            placeholder={t("criteria_en_placeholder")}
            name="criteria_en"
            value={formData.criteria_translations.en}
            onChange={handleTextChange}
            error={!!formErrors.criteria_en}
            helperText={formErrors.criteria_en}
            multiline
            rows={4}
            sx={{ mb: 3, "& .MuiInputBase-input": { color: "#F3F4F6" } }}
          />
          <TextField
            fullWidth
            label={t("criteria_ar")}
            placeholder={t("criteria_ar_placeholder")}
            name="criteria_ar"
            value={formData.criteria_translations.ar}
            onChange={handleTextChange}
            error={!!formErrors.criteria_ar}
            helperText={formErrors.criteria_ar}
            multiline
            rows={4}
            sx={{ mb: 3, "& .MuiInputBase-input": { color: "#F3F4F6" } }}
          />

          <Box sx={{ mb: 3 }}>
            <Typography sx={{ color: "#D1D5DB", mb: 1 }}>
              {t("badge_icon")}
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
                border: `1px solid ${formErrors.Icon ? "#EF4444" : "#6B7280"}`,
              }}
            />
            {formErrors.Icon && (
              <Typography
                sx={{ color: "#EF4444", fontSize: "0.75rem", mt: 0.5 }}
              >
                {formErrors.Icon}
              </Typography>
            )}
            {formData.Icon && (
              <Box sx={{ mt: 1 }}>
                <Typography sx={{ color: "#D1D5DB" }}>
                  {t("selected")}: {formData.Icon.name}
                </Typography>
                <img
                  src={URL.createObjectURL(formData.Icon)}
                  alt="Badge Icon Preview"
                  style={{ maxWidth: "100px", marginTop: "8px" }}
                />
              </Box>
            )}
          </Box>

          <Box sx={{ display: "flex", gap: 2 }}>
            <StyledButton
              type="submit"
              variant="contained"
              disabled={isLoading || Object.values(formErrors).some(Boolean)}
              sx={{ backgroundColor: "#10B981", color: "#F3F4F6", flex: 1 }}
            >
              {isLoading ? (
                <CircularProgress size={24} sx={{ color: "#F3F4F6" }} />
              ) : (
                t("add_badge")
              )}
            </StyledButton>
            <StyledButton
              variant="outlined"
              onClick={handleCancel}
              sx={{ borderColor: "#6B7280", color: "#00122e", flex: 1 }}
            >
              {t("cancel_label")}
            </StyledButton>
          </Box>
        </form>
      </Box>
    </Box>
  );
};

export default AddNewBadge;
