import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUserData,
  logoutUser,
  fetchNumberOfNotifications,
} from "../Store/slices/authSlice";
import { Avatar } from "@mui/material";
import { useTranslation } from "react-i18next";
import NotificationPopup from "../../components/page/Notification/NotificationPopup";
import { FlagIcon } from "react-flag-kit";

function ResponsiveAppBar({ setAlert }) {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const avatar = localStorage.getItem("avatar");
  const pages = ["projects", "leaderboards", "contacts", "about"];

  // Settings menu with adminOnly flag
  const loggedInSettings = [
    { key: "profile", path: "/profile" },
    { key: "account", path: "/account" },
    { key: "badges", path: "/badges" },
    { key: "dashboard", path: "/dashboard", adminOnly: true }, // Admin only
    { key: "logout", path: "/logout" },
  ];

  const [navOpen, setNavOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, userData, error } = useSelector((state) => state.auth);
  const menuRef = useRef(null);
  
  // Fetch user data if logged in
  useEffect(() => {
    if (token) dispatch(fetchUserData());
  }, [dispatch, token]);

  // Fetch notifications
  useEffect(() => {
    dispatch(fetchNumberOfNotifications());
  }, [dispatch]);

  // Handle error alert
  useEffect(() => {
    if (error) {
      setAlert({
        open: true,
        severity: "error",
        message: t("error_fetch_profile"),
      });
    }
  }, [error, setAlert, t]);

  // Close user menu on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    };
    if (userMenuOpen)
      document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [userMenuOpen]);

  // Logout handler
  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await dispatch(logoutUser()).unwrap();
      setUserMenuOpen(false);
      navigate("/", { replace: true });
      setAlert({
        open: true,
        severity: "success",
        message: t("logout_success"),
      });
    } catch {
      setAlert({
        open: true,
        severity: "error",
        message: t("logout_fail"),
      });
    } finally {
      setIsLoggingOut(false);
    }
  };

  const handleNavigateToLogin = () => navigate("/login");

  return (
    <header className="fixed top-0 left-0 w-full bg-transparent backdrop-blur-md shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="logo">
          <Link
            to="/"
            className="text-2xl font-bold text-white tracking-wide hover:text-blue-300 transition-colors duration-300"
          >
            DevClash
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div
          className="sm:hidden text-2xl text-white cursor-pointer"
          onClick={() => setNavOpen(!navOpen)}
        >
          ☰
        </div>

        {/* Navigation Links */}
        <nav
          className={`${
            navOpen ? "flex" : "hidden"
          } sm:flex flex-col sm:flex-row gap-4 sm:gap-6 absolute sm:static top-16 ${
            dir === "rtl" ? "right-0" : "left-0"
          } bg-gray-800 sm:bg-transparent p-4 sm:p-0 transition-all duration-300 ease-in-out`}
        >
          {pages.map((page) => (
            <Link
              key={page}
              to={`/${page.toLowerCase()}`}
              className={`text-white text-lg sm:text-xl font-semibold px-3 py-2 rounded-md hover:bg-blue-500 hover:bg-opacity-20 transition-colors duration-200 ${
                dir === "rtl" ? "text-right" : "text-left"
              }`}
              onClick={() => setNavOpen(false)}
            >
              {t(page)}
            </Link>
          ))}
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Language Toggle */}
          <div
            className="cursor-pointer"
            onClick={() => {
              const newLang = i18n.language === "en" ? "ar" : "en";
              i18n.changeLanguage(newLang);
            }}
          >
            {i18n.language === "en" ? (
              <FlagIcon code="US" size={32} />
            ) : (
              <FlagIcon code="SA" size={32} />
            )}
          </div>

          {/* Notifications */}
          <NotificationPopup setAlert={setAlert} />

          {/* User avatar & menu */}
          {token ? (
            <div className="relative flex items-center gap-2" ref={menuRef}>
              <Avatar
                src={`http://localhost:8000/storage/avatars/${avatar}`}
                className="w-10 h-10 rounded-full cursor-pointer border-2 border-blue-600 hover:border-blue-700 transition-colors duration-200"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
              />
              {userData && (
                <span className="text-white text-lg font-medium">
                  {userData.name || t("user")}
                </span>
              )}
              {userMenuOpen && (
                <div
                  className={`absolute mt-2 w-48 bg-gray-800 rounded-lg shadow-xl py-2 animate-fade-in top-full ${
                    dir === "rtl" ? "left-0" : "right-0"
                  } z-50`}
                >
                  {loggedInSettings.map((item) => {
                    // Admin-only check
                    if (item.adminOnly && !userData?.Is_Admin ) return null;

                    return (
                      <div key={item.key}>
                        {item.key === "logout" ? (
                          <button
                            onClick={handleLogout}
                            disabled={isLoggingOut}
                            className={`w-full px-4 py-2 text-sm text-white hover:bg-gray-700 transition-colors duration-200 disabled:opacity-50 ${
                              dir === "rtl" ? "text-right" : "text-left"
                            }`}
                          >
                            {isLoggingOut ? t("logging_out") : t("logout")}
                          </button>
                        ) : (
                          <Link
                            to={item.path}
                            onClick={() => setUserMenuOpen(false)}
                            className={`block px-4 py-2 text-sm text-white hover:bg-gray-700 transition-colors duration-200 ${
                              dir === "rtl" ? "text-right" : "text-left"
                            }`}
                          >
                            {t(item.key)}
                          </Link>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={handleNavigateToLogin}
              className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
            >
              {t("login_register")}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default ResponsiveAppBar;
