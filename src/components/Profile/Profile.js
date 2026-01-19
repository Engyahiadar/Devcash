import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Box, Typography, Avatar, Card, CardContent, CircularProgress } from "@mui/material";
import { Link } from "react-router-dom";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import LocalPoliceTwoToneIcon from "@mui/icons-material/LocalPoliceTwoTone";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import VerifiedIcon from "@mui/icons-material/Verified";
import {
  fetchUserData,
  fetchAcceptedProjects,
  fetchSelectProjects,
} from "../Store/slices/authSlice";
import { useTranslation } from "react-i18next";

const Profile = () => {
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();
  const dir = i18n.dir(); // "ltr" or "rtl"

  const { userData, isLoading, error, acceptedProjects, selectProjects } =
    useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchUserData());
    dispatch(fetchAcceptedProjects());
    dispatch(fetchSelectProjects());
  }, [dispatch]);

  if (error) {
    return (
      <Box
        sx={{
          backgroundColor: "transparent",
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
        }}
      >
        <Typography variant="h6" color="error">
          {error}
        </Typography>
      </Box>
    );
  }

  if (isLoading || !userData) {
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

  return (
    <Box
      className="profile-root"
      sx={{
        backgroundColor: "transparent",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        marginTop: "80px",
        position: "relative",
        padding: 6,
      }}
      dir={dir}
    >
      <style>{`
        .profile-root { min-height: calc(100vh - 80px); }

        .fiery-card {
          position: relative;
          z-index: 4;
          max-width: 1250px; /* bigger card */
          background:
            radial-gradient(circle at 30% 30%, rgba(255,107,107,0.35), transparent 35%),
            radial-gradient(circle at 70% 70%, rgba(255,184,108,0.28), transparent 30%),
            linear-gradient(180deg, rgba(255,255,255,0.02), rgba(245,245,245,0.01));
          border-radius: 24px;
          padding: 60px;
          box-shadow: 0 28px 72px rgba(10,16,24,0.45);
          border: 1px solid rgba(255,140,40,0.06);
          overflow: visible;
        }

        .avatar-wrap {
          display:inline-block;
          border-radius:50%;
          padding:0;
          margin-right:20px;
          z-index:5;
        }
        .avatar-wrap .MuiAvatar-root {
          width: 140px !important;  
          height: 140px !important;
          font-size:36px !important;
          border: 3px solid rgba(255,255,255,0.08);
          box-shadow: 0 12px 30px rgba(0,0,0,0.45);
        }

        .name-stack { display:flex; flex-direction:column; gap:10px; position:relative; z-index:4; }
        .gradient-title {
          background: linear-gradient(90deg, #fff1d6, #ffb98a 55%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight:800;
          letter-spacing:0.3px;
          font-size: 44px; 
          line-height: 1.1;
        }
        .level-title { color:#2fd29a; font-weight:700; font-size:18px; }
        .level-id { color: rgba(255,255,255,0.9); font-size:15px; }

        .stats-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
          margin-top: 30px;
          z-index:4;
        }
        @media (min-width: 880px) {
          .stats-grid { grid-template-columns: 1fr 1fr; }
        }

        .stat-card {
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:14px;
          background: rgba(255,255,255,0.02);
          border-radius:14px;
          padding:18px 22px;
          min-height:80px;
          border: 1px solid rgba(255,255,255,0.05);
          text-decoration:none;
          transition: none;
        }

        /* remove hover globally */
        .stat-card:hover {
          transform: none;
          box-shadow: none;
        }

        /* enable hover only on these */
        .stat-card.hover-enabled:hover {
          transform: translateY(-6px);
          box-shadow: 0 18px 44px rgba(0,0,0,0.4);
        }

        .stat-left { display:flex; align-items:center; gap:12px; min-width:0; }
        .stat-inline-icon { width:20px; height:20px; display:inline-flex; align-items:center; justify-content:center; color:#FFC55A; flex-shrink:0; }
        .stat-title { color:#2fd29a; font-weight:700; font-size:18px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .stat-value { color:#fff; font-weight:800; font-size:20px; margin-left:16px; white-space:nowrap; flex-shrink:0; }

        @media (max-width:700px) {
          .avatar-wrap .MuiAvatar-root { width:110px !important; height:110px !important; font-size:28px !important; }
          .gradient-title { font-size:32px !important; }
          .stat-card { padding:14px; min-height:68px; }
          .fiery-card { padding: 32px; border-radius:20px; }
        }
      `}</style>

      <Card className="fiery-card" elevation={6}>
        <CardContent sx={{ position: "relative", zIndex: 4 }}>
          <Box display="flex" alignItems="center" mb={3} sx={{ gap: 3 }}>
            <Box className="avatar-wrap">
              <Avatar
                src={userData.avatar_url}
                sx={{ width: 140, height: 140, fontSize: 36 }}
              />
            </Box>

            <Box className="name-stack">
              <Typography variant="h4" className="gradient-title">
                {userData.name}
              </Typography>

              <Box>
                <Typography className="level-title">
                  {userData.level?.Title
                    ? userData.level.Title
                    : t("not_available")}
                </Typography>
                <Typography sx={{paddingY:0}} className="level-id">
                  {userData.type.Title}
                </Typography>
              </Box>
              <Box mt={1}>
                <Typography
                  variant="body1"
                  sx={{
                    color: "rgba(255,255,255,0.95)",
                    maxWidth: 720,
                    fontSize: "17px",
                  }}
                >
                  {userData.Biography}
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Stats grid */}
          <Box className="stats-grid" sx={{ mt: 1 }}>
            <Card className="stat-card" sx={{ backgroundColor: "transparent" }}>
              <Box className="stat-left">
                <span className="stat-inline-icon">
                  <EmojiEventsIcon sx={{ fontSize: 20 }} />
                </span>
                <span className="stat-title">{t("rank")}</span>
              </Box>
              <Box className="stat-value">{userData.rank || 0}</Box>
            </Card>

            <Card
              component={Link}
              to="/user-badges"
              className="stat-card hover-enabled"
              sx={{ backgroundColor: "transparent" }}
            >
              <Box className="stat-left">
                <span className="stat-inline-icon">
                  <LocalPoliceTwoToneIcon sx={{ fontSize: 20 }} />
                </span>
                <span className="stat-title">{t("badges")}</span>
              </Box>
              <Box className="stat-value">{userData.badges?.length || 0}</Box>
            </Card>

            <Card className="stat-card" sx={{ backgroundColor: "transparent" }}>
              <Box className="stat-left">
                <span className="stat-inline-icon">
                  <LocalFireDepartmentIcon sx={{ fontSize: 20 }} />
                </span>
                <span className="stat-title">{t("xp")}</span>
              </Box>
              <Box className="stat-value">{userData.TotalXP || 0}</Box>
            </Card>

            <Card
              component={Link}
              to="/accepted-projects"
              className="stat-card hover-enabled"
              sx={{ backgroundColor: "transparent" }}
            >
              <Box className="stat-left">
                <span className="stat-inline-icon">
                  <VerifiedIcon sx={{ fontSize: 20 }} />
                </span>
                <span className="stat-title">
                  {t("view_completed_projects")}
                </span>
              </Box>
              <Box className="stat-value">{acceptedProjects.length || 0}</Box>
            </Card>

            <Card
              component={Link}
              to="/select-projects"
              className="stat-card hover-enabled"
              sx={{ backgroundColor: "transparent" }}
            >
              <Box className="stat-left">
                <span className="stat-inline-icon">
                  <CheckCircleOutlineIcon sx={{ fontSize: 20 }} />
                </span>
                <span className="stat-title">{t("view_select_project")}</span>
              </Box>
              <Box className="stat-value">{selectProjects.length || 0}</Box>
            </Card>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Profile;
