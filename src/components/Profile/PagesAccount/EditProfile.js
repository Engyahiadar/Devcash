import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Avatar,
  TextField,
  Button,
  CircularProgress,
  styled,
} from "@mui/material";
import {
  fetchUserData,
  updateProfileData,
  clearError,
  clearSuccessMessage,
} from "../../Store/slices/authSlice";
import { useTranslation } from "react-i18next";

const EditAvatarWrapper = styled(Box)(({ theme }) => ({
  width: "100%",
  maxWidth: 500,
  padding: theme.spacing(3),
  margin: "auto",
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[4],
  borderRadius: theme.shape.borderRadius,
}));

const FormContainer = styled(Box)(({ theme }) => ({
  width: "100%",
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(2),
}));

const StyledButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(2),
  padding: theme.spacing(1, 3),
  fontWeight: "bold",
}));

const EditProfile = ({ onClose, setAlert = () => {} }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { userData, isLoading, error, successMessage, token } = useSelector(
    (state) => state.auth
  );

  const [formData, setFormData] = useState({
    name: "",
    Avatar: null,
    Biography: "",
  });
  const [formErrors, setFormErrors] = useState({ name: "", Avatar: "", Biography: "" });
  const [preview, setPreview] = useState("");

  // Fetch user data
  useEffect(() => {
    if (token) dispatch(fetchUserData());
    else navigate("/login");
  }, [dispatch, token, navigate]);

  // Populate form with user data
  useEffect(() => {
    if (userData) {
      setFormData({
        name: userData.name || "",
        Avatar: null,
        Biography: userData.Biography || "",
      });
      setPreview(
        userData.Avatar
          ? `http://localhost:8000/storage/avatars/${userData.Avatar}`
          : "/default-avatar.png"
      );
    }
  }, [userData]);

  // Handle server error/success messages
  useEffect(() => {
    if (error) {
      const serverErrors = {
        name: error.name?.[0] || "",
        Avatar: error.Avatar?.[0] || "",
        Biography: error.Biography?.[0] || "",
      };
      setFormErrors((prev) => ({ ...prev, ...serverErrors }));
      const alertMessage =
        Object.values(serverErrors).filter((e) => e).join(", ") ||
        error.message ||
        t("editProfile.failed");
      setAlert({ open: true, severity: "error", message: alertMessage });
      dispatch(clearError());
    }
    if (successMessage) {
      setAlert({ open: true, severity: "success", message: successMessage });
      dispatch(clearSuccessMessage());
      onClose();
    }
  }, [error, successMessage, setAlert, dispatch, onClose, t]);

  // Handle any text change (no required validation)
  const handleTextChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => ({ ...prev, [name]: "" })); // clear error on change
  };

  // Handle avatar file
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validTypes = ["image/jpeg", "image/png", "image/gif"];
      const maxSize = 5 * 1024 * 1024;
      if (!validTypes.includes(file.type)) {
        setFormErrors((prev) => ({ ...prev, Avatar: t("editProfile.errors.avatarInvalidType") }));
        return;
      }
      if (file.size > maxSize) {
        setFormErrors((prev) => ({ ...prev, Avatar: t("editProfile.errors.avatarTooLarge") }));
        return;
      }
      setFormData((prev) => ({ ...prev, Avatar: file }));
      setPreview(URL.createObjectURL(file));
      setFormErrors((prev) => ({ ...prev, Avatar: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Allow any values, just send data to server
    dispatch(updateProfileData(formData));
  };

  const handleCancel = () => onClose();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "transparent",
        pt: "90px",
        px: { xs: 2, sm: 4 },
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <EditAvatarWrapper>
        <Typography
          variant="h4"
          sx={{ fontWeight: "bold", mb: 3, textAlign: "center", fontSize: { xs: "1.75rem", sm: "2.125rem" } }}
        >
          {t("editProfile.title")}
        </Typography>
        {isLoading && (
          <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", py: 4 }}>
            <CircularProgress sx={{ color: "#10B981" }} />
            <Typography sx={{ color: "#000", ml: 2 }}>{t("editProfile.loading")}</Typography>
          </Box>
        )}
        {!isLoading && (
          <form onSubmit={handleSubmit}>
            <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
              <Avatar src={preview} sx={{ width: 120, height: 120, border: "2px solid #6B7280" }} />
            </Box>
            <Box sx={{ mb: 3 }}>
              <Typography sx={{ color: "#000", mb: 1 }}>{t("editProfile.profilePicture")}</Typography>
              <Button variant="contained" component="label" sx={{ py: 1, px: 2 }}>
                {t("editProfile.chooseFile")}
                <input type="file" accept="image/*" onChange={handleFileChange} hidden />
              </Button>
              {formErrors.Avatar && <Typography sx={{ color: "#EF4444", fontSize: "0.75rem", mt: 0.5 }}>{formErrors.Avatar}</Typography>}
            </Box>
            <FormContainer>
              <TextField
                label={t("editProfile.name")}
                name="name"
                value={formData.name}
                onChange={handleTextChange}
                error={!!formErrors.name}
                helperText={formErrors.name}
                fullWidth
              />
              <TextField
                label={t("editProfile.biography")}
                name="Biography"
                value={formData.Biography}
                onChange={handleTextChange}
                error={!!formErrors.Biography}
                helperText={formErrors.Biography}
                fullWidth
                multiline
                rows={4}
              />
              <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
                <StyledButton type="submit" variant="contained" disabled={isLoading}>
                  {isLoading ? <CircularProgress size={24} sx={{ color: "#F3F4F6" }} /> : t("editProfile.saveChanges")}
                </StyledButton>
                <StyledButton variant="outlined" onClick={handleCancel} disabled={isLoading}>
                  {t("editProfile.cancel")}
                </StyledButton>
              </Box>
            </FormContainer>
          </form>
        )}
      </EditAvatarWrapper>
    </Box>
  );
};

EditProfile.propTypes = {
  onClose: PropTypes.func.isRequired,
  setAlert: PropTypes.func,
};

EditProfile.defaultProps = {
  setAlert: (alert) => console.log("Alert:", alert),
};

export default EditProfile;
