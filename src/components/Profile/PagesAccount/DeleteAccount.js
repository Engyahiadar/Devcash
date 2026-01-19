import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  styled,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { deleteAccount } from "../../Store/slices/authSlice";

// Styled components
const DeleteCard = styled(Card)(({ theme }) => ({
  width: "100%",
  maxWidth: 500,
  padding: theme.spacing(3),
  margin: "auto",
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[4],
  borderRadius: theme.shape.borderRadius,
}));

const DeleteButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(2),
  padding: theme.spacing(1.5),
  fontSize: "16px",
  fontWeight: "bold",
  backgroundColor: theme.palette.error.main,
  color: "#fff",
}));

const DeleteAccount = ({ setAlert = () => {} }) => {
  const { t } = useTranslation();
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, token } = useSelector((state) => state.auth);

  if (!token) {
    navigate("/login");
    return null;
  }

  const handleOpenDeleteDialog = () => {
    setOpenDeleteDialog(true);
  };

  const handleCloseDeleteDialog = () => {
    setOpenDeleteDialog(false);
    setError("");
  };

  const handleDeleteAccount = async () => {
    try {
      await dispatch(deleteAccount()).unwrap();
      if (typeof setAlert === "function") {
        setAlert({
          open: true,
          severity: "success",
          message: t("deleteAccount.success"),
        });
      }
      handleCloseDeleteDialog();
      navigate("/login");
    } catch (err) {
      const errorMessage = err?.message || t("deleteAccount.failed");
      if (typeof setAlert === "function") {
        setAlert({
          open: true,
          severity: "error",
          message: errorMessage,
        });
      } else {
        setError(errorMessage);
      }
      handleCloseDeleteDialog();
    }
    window.history.replaceState({}, "", "/");
    navigate("/", { replace: true });
  };

  return (
    <Box
      sx={{
        p: "90px",
        px: { xs: 2, sm: 4 },
        display: "flex",
        alignItems: "center",
      }}
    >
      <DeleteCard>
        <CardContent>
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography
              variant="h3"
              component="h1"
              sx={{ fontWeight: "bold", color: "text.primary" }}
            >
              {t("deleteAccount.title")}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
              {t("deleteAccount.subtitle")}
            </Typography>
            {error && (
              <Typography variant="body2" color="error" sx={{ mt: 2 }}>
                {error}
              </Typography>
            )}
          </Box>
          <DeleteButton
            variant="contained"
            fullWidth
            disabled={isLoading}
            onClick={handleOpenDeleteDialog}
            aria-label={t("deleteAccount.ariaLabel")}
          >
            {isLoading
              ? t("deleteAccount.deleting")
              : t("deleteAccount.button")}
          </DeleteButton>
        </CardContent>
      </DeleteCard>
      <Dialog open={openDeleteDialog} onClose={handleCloseDeleteDialog}>
        <DialogTitle>{t("deleteAccount.confirmTitle")}</DialogTitle>
        <DialogContent>
          <Typography>{t("deleteAccount.confirmMessage")}</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDeleteDialog} color="primary">
            {t("common.cancel")}
          </Button>
          <Button onClick={handleDeleteAccount} color="error" autoFocus>
            {t("common.delete")}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DeleteAccount;
