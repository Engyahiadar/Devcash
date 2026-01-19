import React, { useState } from "react";
import { Box, Typography, Button, styled } from "@mui/material";
import { motion } from "framer-motion";
import ChangePassword from "../../Profile/PagesAccount/ChangePassword";
import DeleteAccount from "../../Profile/PagesAccount/DeleteAccount";
import EditProfile from "../../Profile/PagesAccount/EditProfile";
import { useTranslation } from "react-i18next"; // <-- Import the hook

// 🌌 Main Wrapper
const AccountWrapper = styled(motion(Box))(({ theme }) => ({
  background: "rgba(30, 41, 59, 0.65)",
  backdropFilter: "blur(12px)",
  border: "1px solid rgba(255,255,255,0.15)",
  padding: theme.spacing(6),
  borderRadius: theme.spacing(3),
  margin: "100px auto",
  textAlign: "center",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
  position: "relative",
  overflow: "hidden",
  minHeight: "70vh",
  maxWidth: "1000px",
  width: "90%",

  "&::before": {
    content: '""',
    position: "absolute",
    top: "-50%",
    left: "-50%",
    width: "200%",
    height: "200%",
    background:
      "radial-gradient(circle at center, rgba(59,130,246,0.25), transparent 70%)",
    animation: "spin 40s linear infinite",
    zIndex: 0,
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(3),
    margin: "60px auto",
  },

  "@keyframes spin": {
    "0%": { transform: "rotate(0deg)" },
    "100%": { transform: "rotate(360deg)" },
  },
}));

// 🎛 Buttons Layout
const ButtonsGrid = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
  gap: theme.spacing(3),
  width: "100%",
  maxWidth: 600,
  marginTop: theme.spacing(4),

  [theme.breakpoints.down("sm")]: {
    gridTemplateColumns: "1fr",
    gap: theme.spacing(2),
  },
}));

// ✨ Styled Button
const StyledButton = styled(motion(Button))(({ theme }) => ({
  minHeight: 60,
  fontWeight: "bold",
  fontSize: "1rem",
  borderRadius: 12,
  background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
  color: "#fff",
  boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
  "&:hover": {
    background: "linear-gradient(135deg, #3b82f6, #1e40af)",
    boxShadow: "0 6px 20px rgba(37,99,235,0.1)",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "0.9rem",
    minHeight: 50,
  },
}));

const Account = ({ setAlert }) => {
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [showDeleteAccount, setShowDeleteAccount] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const { t } = useTranslation(); // <-- Get the 't' function here

  const handleCloseAll = () => {
    setShowChangePassword(false);
    setShowDeleteAccount(false);
    setShowEditProfile(false);
  };

  return (
    <AccountWrapper>
      {/* Header */}
      <Box sx={{ textAlign: "center", color: "#fff", zIndex: 1 }}>
        <Typography variant="h3" sx={{ fontWeight: "bold" }}>
          {t("account_settings")} {/* <-- Use translation key */}
        </Typography>
        <Typography variant="body1" mt={1} sx={{ color: "#ccc" }}>
          {t("account_tagline")} {/* <-- Use translation key */}
        </Typography>
      </Box>

      {/* Buttons */}
      <ButtonsGrid>
        <StyledButton
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            setShowChangePassword(true);
            setShowDeleteAccount(false);
            setShowEditProfile(false);
          }}
        >
          {t("change_password")} {/* <-- Use translation key */}
        </StyledButton>

        <StyledButton
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            setShowEditProfile(true);
            setShowChangePassword(false);
            setShowDeleteAccount(false);
          }}
        >
          {t("edit_profile")} {/* <-- Use translation key */}
        </StyledButton>

        <StyledButton
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          color="error"
          sx={{ background: "linear-gradient(135deg, #dc2626, #b91c1c)" }}
          onClick={() => {
            setShowDeleteAccount(true);
            setShowChangePassword(false);
            setShowEditProfile(false);
          }}
        >
          {t("delete_account")} {/* <-- Use translation key */}
        </StyledButton>

        <StyledButton
          variant="outlined"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          sx={{
            background: "transparent",
            color: "#fff",
            border: "1px solid #3b82f6",
          }}
          onClick={handleCloseAll}
        >
          {t("close_all")} {/* <-- Use translation key */}
        </StyledButton>
      </ButtonsGrid>

      {/* Pages */}
      {showChangePassword && (
        <ChangePassword onClose={handleCloseAll} setAlert={setAlert} />
      )}
      {showDeleteAccount && (
        <DeleteAccount onClose={handleCloseAll} setAlert={setAlert} />
      )}
      {showEditProfile && (
        <EditProfile onClose={handleCloseAll} setAlert={setAlert} />
      )}
    </AccountWrapper>
  );
};

export default Account;
