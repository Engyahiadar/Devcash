// notification.js
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchNotifications,
  clearError,
  markNotificationAsRead,
} from "../../Store/slices/authSlice";
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  CircularProgress,
  Paper,
} from "@mui/material";

const getNotificationIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2a3 3 0 0 0-3 3v1.1C6.7 7.3 5 9.9 5 13v3l-1 1v1h16v-1l-1-1v-3c0-3.1-1.7-5.7-4-6.9V5a3 3 0 0 0-3-3zM7 20a5 5 0 0 0 10 0H7z" />
  </svg>
);

const Notifications = ({ setAlert, isEmbedded = false }) => {
  const dispatch = useDispatch();
  const { notifications, isLoading, error } = useSelector(
    (state) => state.auth
  );
  const [showError, setShowError] = useState(false);

  const notif = notifications?.data?.notifications || [];
  const unreadCount = notif.filter((n) => !n.Is_read).length;

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      if (typeof setAlert === "function") {
        setAlert({ open: true, severity: "error", message: error });
      }
      setShowError(true);
      const timer = setTimeout(() => {
        dispatch(clearError());
        setShowError(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch, setAlert]);

  const handleNotificationClick = (notificationId) => {
    dispatch(markNotificationAsRead(notificationId))
      .unwrap()
      .then(() => {
        if (typeof setAlert === "function") {
          setAlert({
            open: true,
            severity: "success",
            message: "Notification marked as read!",
          });
        }
      })
      .catch((err) => {
        if (typeof setAlert === "function") {
          setAlert({
            open: true,
            severity: "error",
            message: err?.message || "Failed to mark notification as read",
          });
        }
      });
  };

  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: isEmbedded ? 80 : "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: isEmbedded ? 1 : 0,
        }}
      >
        <CircularProgress color="primary" />
      </Box>
    );
  }

  if (!isLoading && !showError && notif.length === 0) {
    if (isEmbedded) {
      return (
        <Paper
          elevation={6}
          sx={{ width: { xs: "92vw", sm: 360 }, p: 2, borderRadius: 2 }}
        >
          <Typography
            variant="subtitle1"
            fontWeight={700}
            sx={{ fontSize: { xs: "0.95rem", sm: "1rem" } }}
          >
            Notifications
          </Typography>
          <Typography
            variant="body2"
            mt={1}
            color="text.secondary"
            sx={{ fontSize: { xs: "0.8rem", sm: "0.9rem" } }}
          >
            No unread notifications.
          </Typography>
        </Paper>
      );
    }

    return (
      <Box className="max-w-4xl mx-auto p-6">
        <Box
          sx={{
            textAlign: "center",
            pt: { xs: 4, sm: 6 },
            pb: { xs: 2, sm: 3 },
            color: "#fff",
          }}
        >
          <Typography variant="h3" fontWeight="bold">
            Notifications
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Typography variant="body1" className="text-gray-600">
            No unread notifications available.
          </Typography>
        </Box>
      </Box>
    );
  }

  // render list helper
  const renderList = (maxW = "100%") => (
    <List disablePadding sx={{ width: maxW }}>
      {notif.map((notification, index) => {
        const unread = !notification.Is_read;
        return (
          <React.Fragment key={notification.id}>
            <ListItem
              alignItems="flex-start"
              sx={{
                backgroundColor: unread ? "#3271b7" : "#fff", // <-- UNREAD background fixed to #3271b7
                borderLeft: unread
                  ? "6px solid rgba(0, 0, 0, 0.32)"
                  : "6px solid transparent",
                "&:hover": { backgroundColor: unread ? "#295f9e" : "#f7f7f7" },
                cursor: unread ? "pointer" : "default",
                py: { xs: 1, sm: 1.75 },
                px: { xs: 2, sm: 3 },
                gap: 2,
                boxSizing: "border-box",
              }}
              onClick={() => unread && handleNotificationClick(notification.id)}
            >
              <ListItemIcon
                sx={{ minWidth: 44, color: unread ? "#FFD700" : "inherit" }}
              >
                {/* icon color follows unread (yellow) for emphasis */}
                <span style={{ display: "inline-flex", alignItems: "center" }}>
                  {getNotificationIcon()}
                </span>
              </ListItemIcon>

              <ListItemText
                primary={notification.Title}
                secondary={
                  <>
                    <Typography
                      component="span"
                      sx={{
                        display: "inline-block",
                        fontSize: { xs: "0.8rem", sm: "0.9rem" },
                        color: unread ? "#eaf3ff" : "text.secondary",
                        lineHeight: 1.3,
                      }}
                    >
                      {notification.Description}
                    </Typography>
                    <br />
                    <Typography
                      component="span"
                      sx={{
                        display: "inline-block",
                        mt: 0.5,
                        fontSize: { xs: "0.72rem", sm: "0.78rem" },
                        color: unread ? "#dbeeff" : "text.disabled",
                      }}
                    >
                      {notification.created_at
                        ? formatDate(notification.created_at)
                        : "Unknown date"}
                    </Typography>
                  </>
                }
                primaryTypographyProps={{
                  sx: {
                    fontWeight: unread ? 700 : 600,
                    fontSize: { xs: "0.95rem", sm: "1rem" },
                    color: unread ? "#ffffff" : "text.primary", // readable on blue
                  },
                }}
                secondaryTypographyProps={{ sx: { whiteSpace: "pre-wrap" } }}
              />
            </ListItem>

            {index < notif.length - 1 && (
              <Divider sx={{ mx: { xs: 2, sm: 3 } }} />
            )}
          </React.Fragment>
        );
      })}
    </List>
  );

  return isEmbedded ? (
    <Paper
      elevation={8}
      sx={{
        width: { xs: "92vw", sm: 360 },
        maxHeight: 520,
        overflow: "auto",
        borderRadius: 2,
      }}
    >
      <Box sx={{ p: 2, borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
        <Typography
          variant="subtitle1"
          fontWeight={700}
          sx={{ fontSize: { xs: "0.95rem", sm: "1rem" } }}
        >
          Notifications
        </Typography>
        {unreadCount > 0 && (
          <Typography
            variant="caption"
            sx={{ display: "block", mt: 0.5, color: "#ffd54f" }}
          >
            {unreadCount} unread
          </Typography>
        )}
      </Box>
      {renderList("100%")}
    </Paper>
  ) : (
    <Box className="max-w-4xl mx-auto p-6">
      <Box
        sx={{
          textAlign: "center",
          pt: { xs: 3, sm: 6 },
          pb: { xs: 2, sm: 3 },
          color: "#fff",
        }}
      >
        <Typography
          variant="h4"
          fontWeight={700}
          sx={{ fontSize: { xs: "1.25rem", sm: "1.5rem" } }}
        >
          Notifications
        </Typography>
      </Box>

      {!isLoading && !showError && notif.length > 0 && (
        <Paper elevation={2} sx={{ borderRadius: 2, overflow: "hidden" }}>
          {renderList("100%")}
        </Paper>
      )}
    </Box>
  );
};

export default Notifications;
