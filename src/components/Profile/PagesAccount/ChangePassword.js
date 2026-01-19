import React, { useRef, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  styled,
} from "@mui/material";
import { changePassword, clearError } from "../../Store/slices/authSlice";
import { useTranslation } from "react-i18next";

// Styled components
const PasswordCard = styled(Card)(({ theme }) => ({
  width: "100%",
  maxWidth: 500,
  padding: theme.spacing(3),
  margin: "auto",
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[4],
  borderRadius: theme.shape.borderRadius,
}));

const SubmitButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(2),
  padding: theme.spacing(1.5),
  fontSize: "16px",
  fontWeight: "bold",
  backgroundColor: theme.palette.primary.main,
  color: "#fff",
  "&:hover": {
    backgroundColor: theme.palette.primary.dark,
  },
}));

const ChangePassword = ({ onClose = () => {}, setAlert = () => {} }) => {
  const oldPasswordRef = useRef();
  const newPasswordRef = useRef();
  const confirmPasswordRef = useRef();
  const formRef = useRef();
  const [oldPasswordError, setOldPasswordError] = useState("");
  const [newPasswordError, setNewPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { isLoading, token } = useSelector((state) => state.auth);

  // Updated regex: at least one lowercase, uppercase, number, special char, min 8
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/;

  // Close form if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (formRef.current && !formRef.current.contains(event.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!token) navigate("/login");
  }, [token, navigate]);

  // Clear errors on mount
  useEffect(() => {
    dispatch(clearError());
    setOldPasswordError("");
    setNewPasswordError("");
    setConfirmPasswordError("");
  }, [dispatch]);

  // Validation functions
  const validateOldPassword = (password) => {
    if (!password) {
      setOldPasswordError(t("changePassword.errors.oldPasswordRequired"));
      return false;
    }
    setOldPasswordError("");
    return true;
  };

  const validateNewPassword = (password) => {
    if (!password) {
      setNewPasswordError(t("changePassword.errors.newPasswordRequired"));
      return false;
    }
    if (!passwordRegex.test(password)) {
      setNewPasswordError(t("changePassword.errors.passwordRegex"));
      return false;
    }
    setNewPasswordError("");
    return true;
  };

  const validateConfirmPassword = (newPassword, confirmPassword) => {
    if (!confirmPassword) {
      setConfirmPasswordError(
        t("changePassword.errors.confirmPasswordRequired")
      );
      return false;
    }
    if (newPassword !== confirmPassword) {
      setConfirmPasswordError(t("changePassword.errors.passwordsDontMatch"));
      return false;
    }
    setConfirmPasswordError("");
    return true;
  };

  const submitHandler = async (event) => {
    event.preventDefault();

    const enteredOldPassword = oldPasswordRef.current.value;
    const enteredNewPassword = newPasswordRef.current.value;
    const enteredConfirmPassword = confirmPasswordRef.current.value;

    const isOldValid = validateOldPassword(enteredOldPassword);
    const isNewValid = validateNewPassword(enteredNewPassword);
    const isConfirmValid = validateConfirmPassword(
      enteredNewPassword,
      enteredConfirmPassword
    );

    if (!isOldValid || !isNewValid || !isConfirmValid) {
      setAlert({
        open: true,
        severity: "error",
        message: t("changePassword.errors.formErrors"),
      });
      return;
    }

    try {
      await dispatch(
        changePassword({
          current_password: enteredOldPassword,
          new_password: enteredNewPassword,
          new_password_confirmation: enteredConfirmPassword,
        })
      ).unwrap();

      setAlert({
        open: true,
        severity: "success",
        message: t("changePassword.success"),
      });

      if (typeof onClose === "function") onClose();
      navigate("/");
    } catch (err) {
      const errorMessage = err?.message || t("changePassword.failed");

      if (err?.errors) {
        if (err.errors.current_password)
          setOldPasswordError(err.errors.current_password[0]);
        if (err.errors.new_password)
          setNewPasswordError(err.errors.new_password[0]);
        if (err.errors.new_password_confirmation)
          setConfirmPasswordError(err.errors.new_password_confirmation[0]);
      } else {
        setOldPasswordError(errorMessage);
      }

      setAlert({
        open: true,
        severity: "error",
        message: errorMessage,
      });
    }
  };

  if (!token) return null;

  return (
    <Box
      sx={{
        pt: "50px",
        px: { xs: 2, sm: 4 },
        display: "flex",
        alignItems: "center",
      }}
    >
      <PasswordCard ref={formRef}>
        <CardContent>
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography
              variant="h3"
              component="h1"
              sx={{ fontWeight: "bold", color: "text.primary" }}
            >
              {t("changePassword.title")}
            </Typography>
          </Box>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mb: 4, textAlign: "center" }}
          >
            {t("changePassword.subtitle")}
          </Typography>
          <form onSubmit={submitHandler}>
            <TextField
              fullWidth
              id="current_password"
              label={t("changePassword.oldPassword")}
              type="password"
              inputRef={oldPasswordRef}
              onChange={() => validateOldPassword(oldPasswordRef.current.value)}
              error={!!oldPasswordError}
              helperText={oldPasswordError}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              id="new_password"
              label={t("changePassword.newPassword")}
              type="password"
              inputRef={newPasswordRef}
              onChange={() => validateNewPassword(newPasswordRef.current.value)}
              error={!!newPasswordError}
              helperText={newPasswordError}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              id="new_password_confirmation"
              label={t("changePassword.confirmPassword")}
              type="password"
              inputRef={confirmPasswordRef}
              onChange={() =>
                validateConfirmPassword(
                  newPasswordRef.current.value,
                  confirmPasswordRef.current.value
                )
              }
              error={!!confirmPasswordError}
              helperText={confirmPasswordError}
              margin="normal"
              required
            />
            <SubmitButton type="submit" variant="contained" fullWidth disabled={isLoading}>
              {isLoading ? t("changePassword.updating") : t("changePassword.submit")}
            </SubmitButton>
          </form>
        </CardContent>
      </PasswordCard>
    </Box>
  );
};

export default ChangePassword;
