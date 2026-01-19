import React, { useState, useEffect } from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import { CssBaseline } from "@mui/material";
import Stack from "@mui/material/Stack";
import Alert from "@mui/material/Alert";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import { prefixer } from "stylis";
import rtlPlugin from "stylis-plugin-rtl";
import i18n from "./i18n";
import { createTheme, ThemeProvider } from "@mui/material/styles";

import ResponsiveAppBar from "./components/Layout/ResponsiveAppBar";
import About from "./components/page/About";
import Contacts from "./components/page/Contacts";
import Footer from "./components/Layout/Footer";
import Login from "./components/Auth/Login";
import MainPage from "./components/page/MainPage";
import Projects from "./components/page/Projects";
import Profile from "./components/Profile/Profile";
import Account from "./components/page/Account/Account";
import PrivacyPolicy from "./components/page/PrivacyPolicy/PrivacyPolicy";
import TermsOfUse from "./components/page/TermsOfUse/TermsOfUse";
import LeaderBoards from "./components/page/LeaderBoards/LeaderBoards";
import AcceptedProjects from "./components/page/AcceptedProjects/AcceptedProjects";
import SelectProjects from "./components/page/AcceptedProjects/SelectProject";
import UploadProject from "./components/page/AcceptedProjects/UploadProject/UploadProject";
import ProblemDetail from "./components/page/ProjectDetail";
import Notifications from "./components/page/Notification/Notification";
import AllBadges from "./components/page/Badges/AllBadges";
import Framworks from "./components/page/Framwork/Framwork";
import ProgrammingLangauge from "./components/page/ProgrammingLangauge/ProgrammingLangauge";
import Platforms from "./components/page/Platforms/Platforms";
import UsBadges from "./components/page/Badges/UsBadges";

import AddNewProject from "./components/Admin/Project/AddNewProject";
import EditProject from "./components/Admin/Project/EditProject";
import Edit from "./components/Admin/Project/Edit";
import AddNewBadges from "./components/Admin/Badges/AddNewBadges";
import EditBadge from "./components/Admin/Badges/EditBadge";
import EditDetailBadge from "./components/Admin/Badges/EditDetailBadge";
import Dashboard from "./components/Admin/Dashpoard/Dashpoard";
import AddNewFramework from "./components/Admin/Frameworks/AddNewFrameworks";
import EditFramwork from "./components/Admin/Frameworks/EditFramwork";
import EditDetailFramwork from "./components/Admin/Frameworks/EditDetailFramwork";
import ReviewProject from "./components/Admin/ReviewProject/ReviewProject";
import ReviewProjectDetail from "./components/Admin/ReviewProject/ReviewProjectDetail";
import AllUser from "./components/Admin/User/AllUser";
import AllAdmin from "./components/Admin/User/AllAdmin";

import AdminRoute from "./components/Auth/AdminRoute"; // 🔑 Protect admin routes

// Helper to create cache with or without RTL
const createEmotionCache = (lang) => {
  return createCache({
    key: lang === "ar" ? "mui-rtl" : "mui",
    stylisPlugins: lang === "ar" ? [prefixer, rtlPlugin] : [],
  });
};

// Helper to create theme with the right font
const getTheme = (language) =>
  createTheme({
    typography: {
      fontFamily:
        language === "ar"
          ? "'Tajawal', serif" // Arabic font
          : "'Montserrat', sans-serif", // English/Latin font
    },
  });

function App() {
  const [alert, setAlert] = useState({
    open: false,
    severity: "success",
    message: "",
  });

  const [cache, setCache] = useState(createEmotionCache(i18n.language));
  const [theme, setTheme] = useState(getTheme(i18n.language));

  useEffect(() => {
    const handleLangChange = (lng) => {
      document.dir = lng === "ar" ? "rtl" : "ltr";

      // Add language class to body for global font
      document.body.classList.remove("ar", "en");
      document.body.classList.add(lng === "ar" ? "ar" : "en");

      setCache(createEmotionCache(lng));
      setTheme(getTheme(lng));
    };

    i18n.on("languageChanged", handleLangChange);

    // Initialize on mount
    handleLangChange(i18n.language);

    return () => {
      i18n.off("languageChanged", handleLangChange);
    };
  }, []);

  const handleSetAlert = (alertConfig) => {
    setAlert(alertConfig);
    setTimeout(
      () => setAlert({ open: false, severity: "success", message: "" }),
      5000
    );
  };

  return (
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            minHeight: "100vh",
            backgroundColor: "#000e28",
            background: `
              linear-gradient(to top, #003266 0%, #001f3f 30%, #000e28 70%, #001632 100%)
            `,
          }}
        >
          <div style={{ flex: 1 }}>
            <ResponsiveAppBar setAlert={handleSetAlert} />
            <Routes>
              {/* User routes */}
              <Route path="/" element={<Navigate to="/home" replace />} />
              <Route path="/home" element={<MainPage />} />
              <Route path="/about" element={<About />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route
                path="/login"
                element={<Login setAlert={handleSetAlert} />}
              />
              <Route path="/projects" element={<Projects />} />
              <Route
                path="/projects/:id"
                element={<ProblemDetail setAlert={handleSetAlert} />}
              />
              <Route
                path="/notifications"
                element={<Notifications setAlert={handleSetAlert} />}
              />
              <Route path="/profile" element={<Profile />} />
              <Route path="/accepted-projects" element={<AcceptedProjects />} />
              <Route path="/select-projects" element={<SelectProjects />} />
              <Route
                path="/select-projects/:id"
                element={<UploadProject setAlert={handleSetAlert} />}
              />
              <Route path="/account" element={<Account setAlert={handleSetAlert}/>} />
              <Route
                path="/leaderboards"
                element={<LeaderBoards setAlert={handleSetAlert} />}
              />
              <Route path="/badges" element={<AllBadges />} />
              <Route path="/frameworks" element={<Framworks />} />
              <Route path="/platformsa" element={<Platforms />} />
              <Route
                path="/programming_languages"
                element={<ProgrammingLangauge />}
              />
              <Route path="/user-badges" element={<UsBadges />} />
              <Route path="/privacy-and-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-use" element={<TermsOfUse />} />

              {/* Admin routes - protected */}
              <Route
                path="/dashboard"
                element={
                  <AdminRoute>
                    <Dashboard />
                  </AdminRoute>
                }
              />
              <Route
                path="/addnewproject"
                element={
                  <AdminRoute>
                    <AddNewProject setAlert={handleSetAlert} />
                  </AdminRoute>
                }
              />
              <Route
                path="/editproject"
                element={
                  <AdminRoute>
                    <EditProject setAlert={handleSetAlert} />
                  </AdminRoute>
                }
              />
              <Route
                path="/editproject/:id"
                element={
                  <AdminRoute>
                    <Edit setAlert={handleSetAlert} />
                  </AdminRoute>
                }
              />
              <Route
                path="/addnewbadges"
                element={
                  <AdminRoute>
                    <AddNewBadges setAlert={handleSetAlert} />
                  </AdminRoute>
                }
              />
              <Route
                path="/editbadge"
                element={
                  <AdminRoute>
                    <EditBadge setAlert={handleSetAlert} />
                  </AdminRoute>
                }
              />
              <Route
                path="/editbadge/:id"
                element={
                  <AdminRoute>
                    <EditDetailBadge setAlert={handleSetAlert} />
                  </AdminRoute>
                }
              />
              <Route
                path="/addnewframwork"
                element={
                  <AdminRoute>
                    <AddNewFramework setAlert={handleSetAlert} />
                  </AdminRoute>
                }
              />
              <Route
                path="/editframwork"
                element={
                  <AdminRoute>
                    <EditFramwork setAlert={handleSetAlert} />
                  </AdminRoute>
                }
              />
              <Route
                path="/editframwork/:id"
                element={
                  <AdminRoute>
                    <EditDetailFramwork setAlert={handleSetAlert} />
                  </AdminRoute>
                }
              />
              <Route
                path="/review-project"
                element={
                  <AdminRoute>
                    <ReviewProject setAlert={handleSetAlert} />
                  </AdminRoute>
                }
              />
              <Route
                path="/review-project/:id"
                element={
                  <AdminRoute>
                    <ReviewProjectDetail setAlert={handleSetAlert} />
                  </AdminRoute>
                }
              />
              <Route
                path="/all-user"
                element={
                  <AdminRoute>
                    <AllUser setAlert={handleSetAlert} />
                  </AdminRoute>
                }
              />
              <Route
                path="/all-admin"
                element={
                  <AdminRoute>
                    <AllAdmin setAlert={handleSetAlert} />
                  </AdminRoute>
                }
              />
            </Routes>
          </div>
          <Footer />
        </div>

        {alert.open && (
          <Stack
            sx={{
              width: { xs: "80%", sm: "50%", md: "30%" },
              position: "fixed",
              bottom: "20px",
              right: "20px",
              zIndex: 10000,
              px: 4,
            }}
            spacing={2}
          >
            <Alert variant="filled" severity={alert.severity}>
              {alert.message}
            </Alert>
          </Stack>
        )}
      </ThemeProvider>
    </CacheProvider>
  );
}

export default App;
