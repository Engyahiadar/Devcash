import { Box, Typography, Button, Grid, useMediaQuery } from "@mui/material";
import { Link } from "react-router-dom";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import EditIcon from "@mui/icons-material/Edit";
// import { } from "framer-motion;

const Dashboard = () => {
  const menuItems = [
    { text: "Add New Project", icon: <AddCircleOutlineIcon /> },
    { text: "Edit Project",     icon: <EditIcon /> },
    { text: "Add New Badges",    icon: <AddCircleOutlineIcon /> },
    { text: "Edit Badge",        icon: <EditIcon /> },
    { text: "Add New Framwork",    icon: <AddCircleOutlineIcon /> },
    { text: "Edit Framwork",        icon: <EditIcon /> },
  ];

  const isMobile = useMediaQuery("(max-width:600px)");

  return (
    <Box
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
          Dashboard
        </Typography>
        <Typography variant="body1" color="#b0bec5" mb={5}>
          Training problems to boost your DevClash points.
        </Typography>
      </div>

      <Grid container spacing={3} justifyContent="center" alignItems="center">
        {menuItems.map((item, index) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
            <div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              {/* هُنا مسار الـ Link محدث */}
              <Link
                to={`/${item.text.toLowerCase().replace(/\s/g, "")}`}
                style={{ textDecoration: "none" }}
              >
<Button
  fullWidth
  variant="contained"
  startIcon={item.icon}
  sx={{
    backgroundColor: "#16a085", // أخضر مزرق متوسط، مريح وأنيق
    "&:hover": {
      backgroundColor: "#13876f", // أغمق شوي عند التحويم
    },
    fontWeight: "bold",
    px: 4,
    py: 1.5,
    borderRadius: 2,
    boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
    whiteSpace: "nowrap",
    textTransform: "none",
    transition: "transform 0.2s ease-in-out",
    "&:hover": {
      transform: "scale(1.03)",
    },
  }}
>
  {item.text}
</Button>









              </Link>
            </div>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Dashboard;
