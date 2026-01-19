import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllUsers,
  addToAdmin,
  clearError,
  clearSuccessMessage,
} from "../../Store/slices/authSlice";
import { Link as RouterLink } from "react-router-dom";
import {
  Grid,
  Card,
  CardContent,
  CardActions,
  Typography,
  Avatar,
  Button,
  CircularProgress,
  Box,
  Container,
  Alert,
  Snackbar,
} from "@mui/material";
import { useTranslation } from "react-i18next";

const AllUsers = () => {
  const dispatch = useDispatch();
  const { allUsers, isLoading, error, successMessage } = useSelector(
    (state) => state.auth
  );
  const isAdmin = localStorage.getItem("isAdmin") === "true"; // Check if current user is admin
  const { t } = useTranslation();

  useEffect(() => {
    dispatch(fetchAllUsers({}));
    return () => {
      dispatch(clearError());
      dispatch(clearSuccessMessage());
    };
  }, [dispatch]);

  const handleMakeAdmin = (userId) => {
    dispatch(addToAdmin(userId));
  };

  const handleCloseSnackbar = () => {
    dispatch(clearError());
    dispatch(clearSuccessMessage());
  };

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

  if (!isLoading && !error && allUsers.length === 0) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography variant="body1" color="text.secondary">
          {t("allUsers.no_users_found")}
        </Typography>
      </Box>
    );
  }

  if (error) {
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
          {error}
        </Typography>
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Snackbar
        open={Boolean(error || successMessage)}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={error ? "error" : "success"}
          sx={{ width: "100%" }}
        >
          {error || successMessage}
        </Alert>
      </Snackbar>

      <Box
        sx={{
          textAlign: "center",
          pt: { xs: 4, sm: 6 },
          pb: { xs: 2, sm: 3 },
          color: "#fff",
        }}
      >
        <Typography variant="h3" fontWeight="bold">
          {t("allUsers.all_users")}
        </Typography>
        <Typography variant="body1" mt={1} color="#ccc">
          {t("allUsers.training_problems")}
        </Typography>
      </Box>

      {!isLoading && !error && allUsers.length > 0 && (
        <Grid container spacing={3}>
          {allUsers.map((user) => (
            <Grid item xs={12} sm={6} md={4} key={user.id}>
              <Card
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                }}
              >
                <CardContent sx={{ flexGrow: 1, textAlign: "center" }}>
                  <Avatar
                    src={user.avatar_url}
                    alt={`${user.name || t("allUsers.unnamed_user")}'s avatar`}
                    sx={{ width: 100, height: 100, mx: "auto", mb: 2 }}
                  />
                  <Typography variant="h6" gutterBottom>
                    {user.name || t("allUsers.unnamed_user")}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {user.email || t("allUsers.no_email_provided")}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {user.Is_Admin
                      ? t("allUsers.role_admin")
                      : t("allUsers.role_user")}
                  </Typography>
                </CardContent>
                <CardActions sx={{ justifyContent: "center", pb: 2 }}>
                  {isAdmin && !user.Is_Admin && (
                    <Button
                      onClick={() => handleMakeAdmin(user.id)}
                      variant="contained"
                      color="primary"
                      sx={{ ml: 1 }}
                    >
                      {t("allUsers.make_admin")}
                    </Button>
                  )}
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default AllUsers;
