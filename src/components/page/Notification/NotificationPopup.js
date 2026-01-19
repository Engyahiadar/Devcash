// NotificationPopup.js
import React, { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";
import { IconButton, Badge, Paper, ClickAwayListener } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { useSelector } from "react-redux";
// عدّل المسار إذا حفظت notification.js بمكان مختلف:
import Notifications from "./Notification";

const GOLD = "#FFD700";

const NotificationPopup = ({ setAlert, panelWidth = 360 }) => {
  const [open, setOpen] = useState(false);
  const bellRef = useRef(null);
  const panelRef = useRef(null);
  const [pos, setPos] = useState({ top: 0, left: 0 });

  // notificationCount من الريدكس - عادة يمثل عدد الاشعارات (غير مقروءة لو عندك هذا الحقل)
  const { notificationCount } = useSelector((state) => state.auth);
  const hasUnread = (notificationCount || 0) > 0;

  useEffect(() => {
    if (!open) return;
    const compute = () => {
      const bell = bellRef.current;
      if (!bell) return;
      const r = bell.getBoundingClientRect();
      const top = r.bottom + window.scrollY + 10;
      const left = r.right + window.scrollX - panelWidth;
      const safeLeft = Math.max(
        8,
        Math.min(left, window.innerWidth - panelWidth - 8)
      );
      setPos({ top, left: safeLeft });
    };
    compute();
    window.addEventListener("resize", compute);
    window.addEventListener("scroll", compute, true);
    return () => {
      window.removeEventListener("resize", compute);
      window.removeEventListener("scroll", compute, true);
    };
  }, [open, panelWidth]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const getPortalRoot = () => {
    let root = document.getElementById("notification-root");
    if (!root) {
      root = document.createElement("div");
      root.id = "notification-root";
      document.body.appendChild(root);
    }
    return root;
  };

  return (
    <>
      <IconButton
        ref={bellRef}
        onClick={() => setOpen((s) => !s)}
        aria-label="notifications"
      >
        <Badge
          badgeContent={notificationCount}
          color={hasUnread ? "warning" : "primary"}
          showZero
        >
          <NotificationsIcon
            sx={{
              color: hasUnread ? GOLD : "#eee",
              fontSize: { xs: 20, sm: 26 },
            }}
          />
        </Badge>
      </IconButton>

      {open &&
        ReactDOM.createPortal(
          <ClickAwayListener onClickAway={() => setOpen(false)}>
            <div
              ref={panelRef}
              style={{
                position: "absolute",
                top: pos.top,
                left: pos.left,
                width: panelWidth,
                zIndex: 13000,
                pointerEvents: "auto",
              }}
            >
              <Paper
                elevation={10}
                sx={{ borderRadius: 2, overflow: "visible" }}
              >
                <div
                  style={{
                    position: "absolute",
                    right: 16,
                    top: -8,
                    width: 0,
                    height: 0,
                    borderLeft: "8px solid transparent",
                    borderRight: "8px solid transparent",
                    borderBottom: "8px solid #fff",
                    filter: "drop-shadow(0 1px 0 rgba(0,0,0,0.05))",
                  }}
                />
                <Notifications setAlert={setAlert} isEmbedded={true} />
              </Paper>
            </div>
          </ClickAwayListener>,
          getPortalRoot()
        )}
    </>
  );
};

export default NotificationPopup;
