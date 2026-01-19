// SelectProjects.js (translated — strings replaced with i18n keys)
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  styled,
  CircularProgress
} from "@mui/material";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import { fetchSelectProjects, clearError } from "../../Store/slices/authSlice";
import { useTranslation } from "react-i18next";

const ProjectCard = styled(Card)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  padding: theme.spacing(3),
  marginBottom: theme.spacing(3),
  background: "linear-gradient(145deg, #42577d, #51678b)",
  boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
  borderRadius: theme.shape.borderRadius * 1.5,
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  "&:hover": {
    transform: "translateY(-5px)",
    boxShadow: "0 12px 28px rgba(0,0,0,0.6)",
  },
  cursor: "pointer",
}));

const ProjectHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  marginBottom: theme.spacing(2),
}));

const ProjectTitle = styled(Typography)({
  fontWeight: "bold",
  fontSize: "1.5rem",
  color: "#F3F4F6",
  letterSpacing: "0.5px",
  textShadow: "1px 1px 4px rgba(0,0,0,0.5)",
});

const FieldLine = styled(Box)({
  display: "flex",
  flexWrap: "wrap",
  gap: "6px",
  marginBottom: "8px",
});

const FieldLabel = styled(Typography)({
  fontWeight: "bold",
  fontSize: "1.05rem",
  color: "#A5B4FC",
  borderBottom: "2px solid rgba(165,180,252,0.5)",
  paddingRight: "4px",
});

const FieldValue = styled(Typography)({
  fontWeight: 600,
  fontSize: "1.05rem",
  color: "#E5E7EB",
});

const SelectProjects = ({ setAlert }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { selectProjects, isLoading, error } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    dispatch(fetchSelectProjects());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      setAlert({ open: true, severity: "error", message: error });
      setTimeout(() => dispatch(clearError()), 3000);
    }
  }, [error, setAlert, dispatch]);

  const handleCardClick = (projectId) => {
    navigate(`/select-projects/${projectId}`);
  };

  if (isLoading && !selectProjects.length) {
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

  return (//{t("selectProjects.loading")}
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
          sx={{
            fontWeight: "bold",
            color: "#F3F4F6",
            textShadow: "2px 2px 8px rgba(0,0,0,0.5)",
          }}
        >
          {t("selectProjects.title")}
        </Typography>
        <Typography variant="body1" color="#A1A1AA" sx={{ mt: 1 }}>
          {t("selectProjects.subtitle")}
        </Typography>
      </Box>

      {/* Projects Grid */}
      <Grid container spacing={2} justifyContent="center">
        <Grid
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
          {selectProjects.length > 0 ? (
            selectProjects.map((project) => (
              <ProjectCard
                key={project.id}
                sx={{ margin: 2 }}
                onClick={() => handleCardClick(project.id)}
              >
                <ProjectHeader>
                  <LocalFireDepartmentIcon sx={{ mr: 1, color: "#FACC15" }} />
                  <ProjectTitle>{project.Title}</ProjectTitle>
                </ProjectHeader>
                <CardContent sx={{ p: 0 }}>
                  <FieldLine>
                    <FieldLabel>{t("projectqq.description")}</FieldLabel>
                    <FieldValue>{project.ShortDescription}</FieldValue>
                  </FieldLine>
                  <FieldLine>
                    <FieldLabel>{t("projectqq.xpReward")}</FieldLabel>
                    <FieldValue>{project.XPReward}</FieldValue>
                  </FieldLine>
                  <FieldLine>
                    <FieldLabel>{t("projectqq.difficulty")}</FieldLabel>
                    <FieldValue>{project.Difficulty}</FieldValue>
                  </FieldLine>
                  <FieldLine>
                    <FieldLabel>{t("projectqq.status")}</FieldLabel>
                    <FieldValue>
                      {project.pivot.Status}
                    </FieldValue>
                  </FieldLine>
                  {/* <FieldLine>
                    <FieldLabel>{t("project.timeLimit")}</FieldLabel>
                    <FieldValue>{project.TimeLimit}</FieldValue>
                  </FieldLine> */}
                </CardContent>
              </ProjectCard>
            ))
          ) : (
            <Typography
              sx={{ color: "#F3F4F6", textAlign: "center", width: "100%" }}
            >
              {t("selectProjects.noProjects")}
            </Typography>
          )}
        </Grid>
      </Grid>
    </Box>
  );
};

export default SelectProjects;
