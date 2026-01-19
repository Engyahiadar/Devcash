// AcceptedProjects.js (مترجم — استبدال النصوص بمفاتيح i18n)
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
// import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  styled,
} from "@mui/material";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import {
  fetchAcceptedProjects,
  clearError,
} from "../../Store/slices/authSlice"; // Adjust path as needed
import { useTranslation } from "react-i18next";

const ProjectCard = styled(Card)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  padding: theme.spacing(2),
  marginBottom: theme.spacing(2),
  backgroundColor: "#51678b",
  boxShadow: theme.shadows[4],
  borderRadius: theme.shape.borderRadius,
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
}));

const ProjectHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  marginBottom: theme.spacing(1),
}));

const AcceptedProjects = ({ setAlert }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { acceptedProjects, isLoading, error } = useSelector(
    (state) => state.auth
  );

  // Fetch accepted projects on mount
  useEffect(() => {
    dispatch(fetchAcceptedProjects());
  }, [dispatch]);

  // Handle errors with alerts
  useEffect(() => {
    if (error) {
      setAlert({ open: true, severity: "error", message: error });
      setTimeout(() => dispatch(clearError()), 3000);
    }
  }, [error, setAlert, dispatch]);

  // const handleCardClick = (projectId) => {
  //   navigate(`/accepted-projects/${projectId}`);
  // };

  if (isLoading && !acceptedProjects.length) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#F3F4F6",
          px: { xs: 2, sm: 4 },
        }}
      >
        <Typography variant="h6">{t("acceptedProjects.loading")}</Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        pt: "90px",
        px: { xs: 2, sm: 4 },
        backgroundColor: "transparent",
      }}
    >
      {/* Header */}
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Typography
          variant="h3"
          component="h1"
          sx={{ fontWeight: "bold", color: "#fff" }}
        >
          {t("acceptedProjects.title")}
        </Typography>
        <Typography variant="body1" color="#ccc" sx={{ mt: 1 }}>
          {t("acceptedProjects.subtitle")}
        </Typography>
      </Box>

      {/* Projects Grid */}
      <Grid container spacing={2} justifyContent="center">
        <Grid
          item
          xs={12}
          md={10}
          lg={8}
          sx={{
            padding: 4,
            backgroundColor: "transparent",
            display: "flex",
            flexWrap: "wrap",
          }}
        >
          {acceptedProjects.length > 0 ? (
            acceptedProjects.map((project) => (
              <ProjectCard key={project.id} sx={{ margin: 2 }}> {/*onClick={() => handleCardClick(project.id)}*/}
                <ProjectHeader>
                  <LocalFireDepartmentIcon sx={{ mr: 1, color: "#10B981" }} />
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: "medium", color: "#F3F4F6" }}
                  >
                    {project.Title}
                  </Typography>
                </ProjectHeader>
                <CardContent sx={{ p: 0 }}>
                  <Typography variant="body2" color="#D1D5DB" sx={{ mb: 1 }}>
                    {t("project.description")} {project.ShortDescription}
                  </Typography>
                  <Typography variant="body2" color="#D1D5DB" sx={{ mb: 1 }}>
                    {t("project.xpReward")} {project.XPReward}
                  </Typography>
                  <Typography variant="body2" color="#D1D5DB" sx={{ mb: 1 }}>
                    {t("project.difficulty")} {project.Difficulty}
                  </Typography>
                  <Typography variant="body2" color="#D1D5DB" sx={{ mb: 1 }}>
                    {t("project.completion")}{" "}
                    {project.completion_date
                      ? new Date(project.completion_date).toLocaleDateString()
                      : t("project.inProgress")}
                  </Typography>
                  <Typography variant="body2" color="#D1D5DB">
                    {t("project.timeLimit")} {project.TimeLimit}
                  </Typography>
                </CardContent>
              </ProjectCard>
            ))
          ) : (
            <Typography
              sx={{ color: "#F3F4F6", textAlign: "center", width: "100%" }}
            >
              {t("acceptedProjects.noProjects")}
            </Typography>
          )}
        </Grid>
      </Grid>
    </Box>
  );
};

export default AcceptedProjects;
