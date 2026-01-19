import React from "react";
import { Link, useLocation } from "react-router-dom";

const Footer = () => {
  const location = useLocation();
  const isHome = location.pathname === "/home"; // إذا نحنا بالـ Home

  return (
    <div
      style={{
        position: isHome ? "fixed" : "",
        bottom: 0,
        left: 0,
        right: 0,
        padding: "8px 0",
        background: isHome
          ? "transparent !important"
          : "linear-gradient(to to, #001632 0%, #001f3f 30% , #000e28 70% , 001632 100%)",
      }}
    >
      {/* separator line */}
      <div
        style={{
          borderTop: "0.5px solid rgba(255, 255, 255, 0.1)",
          margin: "0 40px",
        }}
      />
      {/* footer content */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "8px 40px",
          background: "transparent",
        }}
      >
        <p style={{ margin: 0, fontSize: "0.75rem", color: "white" }}>
          © 2025 DevClash
        </p>
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <Link
            to="/privacy-and-policy"
            style={{ fontSize: "0.75rem", color: "white" }}
          >
            Privacy and policy
          </Link>
          <span style={{ fontSize: "0.75rem", opacity: 0.6, color: "white" }}>
            |
          </span>
          <Link
            to="/terms-of-use"
            style={{ fontSize: "0.75rem", color: "white" }}
          >
            Terms of use
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Footer;
