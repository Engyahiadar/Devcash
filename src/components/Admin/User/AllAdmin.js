import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllAdmin,
  addToAdmin,
  makeUser,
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
  Snackbar,
  Alert,
} from "@mui/material";

const AllAdmin = () => {
  const dispatch = useDispatch();
  const { allAdmins, isLoading, error, successMessage } = useSelector(
    (state) => state.auth
  );
  const isAdmin = localStorage.getItem("isAdmin") === "true";
  const currentUserId = localStorage.getItem("user_id");

  console.log("allAdmins", allAdmins);

  const addm = allAdmins || [];

  useEffect(() => {
    dispatch(fetchAllAdmin({}));
    return () => {
      dispatch(clearError());
      dispatch(clearSuccessMessage());
    };
  }, [dispatch]);

  const handleMakeAdmin = (userId) => {
    dispatch(addToAdmin(userId));
  };

  const handleMakeUser = (userId) => {
    dispatch(makeUser(userId));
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
  if (!isLoading && !error && addm.length === 0) {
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
          لا يوجد مسؤول.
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
      <Box
        sx={{
          textAlign: "center",
          pt: { xs: 4, sm: 6 },
          pb: { xs: 2, sm: 3 },
          color: "#fff",
        }}
      >
        <Typography variant="h3" fontWeight="bold">
          جميع المسؤولين
        </Typography>
        <Typography variant="body1" mt={1} color="#ccc">
          مشاكل تدريبية لتعزيز نقاطك في DevClash
        </Typography>
      </Box>
      {!isLoading && !error && allAdmins.length > 0 && (
        <Grid container spacing={3}>
          {addm.map((user) => (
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
                    alt={`${user.name || "مستخدم"} - الصورة الرمزية`}
                    sx={{ width: 100, height: 100, mx: "auto", mb: 2 }}
                  />
                  <Typography variant="h6" gutterBottom>
                    {user.name || "مستخدم بدون اسم"}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {user.email || "لا يوجد بريد إلكتروني"}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" mt={1}>
                    الدور: {user.Is_Admin ? "مشرف" : "مستخدم"}
                  </Typography>
                </CardContent>
                <CardActions sx={{ justifyContent: "center", pb: 2 }}>
                  {/* <Button
                    component={RouterLink}
                    to={`/all-user/${user.id}`}
                    variant="contained"
                    color="primary"
                  >
                    View Profile
                  </Button> */}
                  {isAdmin &&
                    user.id !== parseInt(currentUserId) &&
                    !user.Is_Admin && (
                      <Button
                        onClick={() => handleMakeAdmin(user.id)}
                        variant="contained"
                        color="secondary"
                        sx={{ ml: 1 }}
                      >
                        اجعل مشرفاً
                      </Button>
                    )}
                  {isAdmin &&
                    user.id !== parseInt(currentUserId) &&
                    user.Is_Admin && (
                      <Button
                        onClick={() => handleMakeUser(user.id)}
                        variant="contained"
                        color="warning"
                        sx={{ ml: 1 }}
                      >
                        اجعل مستخدماً
                      </Button>
                    )}
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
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
    </Container>
  );
};

export default AllAdmin;
