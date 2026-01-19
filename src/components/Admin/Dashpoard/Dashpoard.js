import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box, Typography, Button, Grid, useMediaQuery } from "@mui/material";
import { Link } from "react-router-dom";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import EditIcon from "@mui/icons-material/Edit";
import { useTranslation } from "react-i18next";
import classes from "./container1.module.css";
import {
  fetchProjectReviews,
  fetchAllUsers,
  fetchAllAdmin,
  clearError,
} from "../../Store/slices/authSlice";

const Dashboard = () => {
  const { t } = useTranslation();
  const isMobile = useMediaQuery("(max-width:600px)");

  const dispatch = useDispatch();
  const { pendingProjectReviews, allUsers,allAdmins, token } = useSelector(
    (state) => state.auth
  );

  const adminn = allAdmins || [];

  console.log("pendingProjectReviews", pendingProjectReviews);
  const hasFetched = useRef(false);
  useEffect(() => {
    if (token && !hasFetched.current) {
      hasFetched.current = true;
      dispatch(fetchProjectReviews())
        .unwrap()
        .catch(() => {});
    }
  }, [dispatch, token]);

  useEffect(() => {
    dispatch(fetchAllUsers({ per_page: 10 })); //page,
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);
  //num admin
  useEffect(() => {
    dispatch(fetchAllAdmin({ })); //page,
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  const menuItems = [
    {
      key: "addnewproject",
      text: t("add_new_project"),
      icon: <AddCircleOutlineIcon />,
    },
    { key: "editproject", text: t("edit_project"), icon: <EditIcon /> },
    {
      key: "addnewbadges",
      text: t("add_new_badge"),
      icon: <AddCircleOutlineIcon />,
    },
    { key: "editbadge", text: t("edit_badge"), icon: <EditIcon /> },
    {
      key: "addnewframwork",
      text: t("add_new_framework"),
      icon: <AddCircleOutlineIcon />,
    },
    { key: "editframwork", text: t("edit_framework"), icon: <EditIcon /> },
  ];

  return (
    <Box
      className={classes.container1}
      sx={{
        minHeight: "100vh",
        backgroundColor: "transparent",
        color: "#fff",
        paddingTop: "100px",
        paddingX: 2,
        textAlign: "center",
      }}
    >
      <div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Typography variant={isMobile ? "h4" : "h3"} fontWeight="bold" mb={1}>
          {t("dashboard")}
        </Typography>
        <Typography variant="body1" color="#b0bec5" mb={5}>
          {t("dashboard_description")}
        </Typography>
      </div>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 2,
            gap: 2,
          }}
        >
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 2,
              background: "#fff",
              borderRadius: 2,
              padding: 1,
              "&:hover": {
                boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                transform: "translateY(-3px)",
              },
            }}
          >
            <Link to="/all-admin">
              <Typography
                color="#333"
                variant="h5"
                component="div"
                fontWeight="bold"
                sx={{ fontSize: "1.5rem" }}
              >
                {t("all_admins")}
              </Typography>
              <Typography
                color="#333"
                variant="body2"
                component="div"
                fontWeight="bold"
                sx={{ fontSize: "1.5rem" }}
              >
                {adminn.length}
              </Typography>
            </Link>
          </Box>
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 2,
              background: "#fff",
              borderRadius: 2,
              padding: 1,
              "&:hover": {
                boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                transform: "translateY(-3px)",
              },
            }}
          >
            <Link to="/all-user">
              <Typography
                color="#333"
                variant="h5"
                component="div"
                fontWeight="bold"
                sx={{ fontSize: "1.5rem" }}
              >
                {t("all_users")}
              </Typography>
              <Typography
                color="#333"
                variant="body2"
                component="div"
                fontWeight="bold"
                sx={{ fontSize: "1.5rem" }}
              >
                {allUsers.length}
              </Typography>
            </Link>
          </Box>

          {/* **************************************************************** */}
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 2,
              background: "#fff",
              borderRadius: 2,
              padding: 1,
              "&:hover": {
                boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                transform: "translateY(-3px)",
              },
            }}
          >
            <Link to="/review-project">
              <Typography
                color="#333"
                variant="h5"
                component="div"
                fontWeight="bold"
                sx={{ fontSize: "1.5rem" }}
              >
                {t("review_projects")}
              </Typography>
              <Typography
                color="#333"
                variant="body2"
                component="div"
                fontWeight="bold"
                sx={{ fontSize: "1.5rem" }}
              >
                {pendingProjectReviews.length}
              </Typography>
            </Link>
          </Box>
        </Box>

        <Grid container spacing={3} justifyContent="center" alignItems="center">
          {menuItems.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
              <div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <Link
                  to={`/${item.key}`} // <-- Fixed routes
                  style={{ textDecoration: "none" }}
                >
                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={item.icon}
                    sx={{
                      backgroundColor: "#16a085",
                      "&:hover": { backgroundColor: "#13876f" },
                      fontWeight: "bold",
                      px: 4,
                      py: 1.5,
                      borderRadius: 2,
                      boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
                      whiteSpace: "nowrap",
                      textTransform: "none",
                      transition: "transform 0.2s ease-in-out",
                      "&:hover": { transform: "scale(1.03)" },
                    }}
                  >
                    {item.text} {/* <-- Translated display text */}
                  </Button>
                </Link>
              </div>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default Dashboard;
