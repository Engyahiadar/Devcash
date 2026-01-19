// import React from "react";
// import { Button } from "@mui/material";
// import { motion } from "framer-motion";
// import { useTranslation } from "react-i18next";
// import { FaBolt, FaPaintBrush, FaTrophy } from "react-icons/fa";
// import { useNavigate } from "react-router-dom"; // ✅ import navigate
// import classes from "./MainPage.module.css";

// function MainPage() {
//   const { t, i18n } = useTranslation();

//   const navigate = useNavigate(); // ✅ initialize navigate

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.15,
//         delayChildren: 1.5,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { y: 20, opacity: 0 },
//     visible: {
//       y: 0,
//       opacity: 1,
//       transition: {
//         type: "spring",
//         stiffness: 100,
//         damping: 10,
//       },
//     },
//   };

//   return (
//     <div
//       className={`${i18n.language === "ar" ? classes.arWrapper : classes.en} ${
//         classes.home
//       }`}
//     >
//       {/* Floating Orbs */}
//       <div className={`${classes.orb} ${classes.orb1}`}></div>
//       <div className={`${classes.orb} ${classes.orb2}`}></div>
//       <div className={`${classes.orb} ${classes.orb3}`}></div>

//       {/* Hero */}
//       <motion.div
//         className={classes.hero}
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0, scale: [1, 1.005, 1] }}
//         transition={{
//           duration: 1,
//           scale: { repeat: Infinity, duration: 8, ease: "easeInOut" },
//         }}
//       >
//         <motion.h1
//           className={classes.logoTitle}
//           initial={{ opacity: 0, scale: 0.9 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 1.2, type: "spring" }}
//         >
//           DevClash
//         </motion.h1>

//         <motion.p
//           className={classes.tagline}
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.6, duration: 1 }}
//         >
//           {t("main_tagline")}
//         </motion.p>

//         <motion.div
//           className={classes.actions}
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 1, duration: 1 }}
//         >
//           {/* ✅ Join button goes to /login */}
//           <Button
//             className={classes.glowBtn}
//             size="large"
//             onClick={() => navigate("/login")}
//           >
//             {t("join_clash")}
//           </Button>

//           {/* ✅ Browse button goes to /projects */}
//           <Button
//             className={classes.outlinedBtn}
//             size="large"
//             onClick={() => navigate("/projects")}
//           >
//             {t("browse_challenges")}
//           </Button>
//         </motion.div>
//       </motion.div>

//       {/* Features */}
//       <motion.ul
//         className={classes.features}
//         variants={containerVariants}
//         initial="hidden"
//         animate="visible"
//       >
//         <motion.li className={classes.featureItem} variants={itemVariants}>
//           <FaBolt className={classes.icon} />
//           <div className={classes.featureText}>
//             <h3>{t("fast_competitions_title")}</h3>
//             <p>{t("fast_competitions_desc")}</p>
//           </div>
//         </motion.li>

//         <motion.li className={classes.featureItem} variants={itemVariants}>
//           <FaPaintBrush className={classes.icon} />
//           <div className={classes.featureText}>
//             <h3>{t("creative_projects_title")}</h3>
//             <p>{t("creative_projects_desc")}</p>
//           </div>
//         </motion.li>

//         <motion.li className={classes.featureItem} variants={itemVariants}>
//           <FaTrophy className={classes.icon} />
//           <div className={classes.featureText}>
//             <h3>{t("earn_badges_title")}</h3>
//             <p>{t("earn_badges_desc")}</p>
//           </div>
//         </motion.li>
//       </motion.ul>
//     </div>
//   );
// }

// export default MainPage;



import React from "react";
import { Button } from "@mui/material";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FaBolt, FaPaintBrush, FaTrophy } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux"; // ✅ import selector
import classes from "./MainPage.module.css";

function MainPage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  // ✅ Get token from Redux state
  const { token } = useSelector((state) => state.auth);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 1.5,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 10 },
    },
  };

  return (
    <div
      className={`${i18n.language === "ar" ? classes.arWrapper : classes.en} ${
        classes.home
      }`}
    >
      {/* Floating Orbs */}
      <div className={`${classes.orb} ${classes.orb1}`}></div>
      <div className={`${classes.orb} ${classes.orb2}`}></div>
      <div className={`${classes.orb} ${classes.orb3}`}></div>

      {/* Hero */}
      <motion.div
        className={classes.hero}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0, scale: [1, 1.005, 1] }}
        transition={{
          duration: 1,
          scale: { repeat: Infinity, duration: 8, ease: "easeInOut" },
        }}
      >
        <motion.h1
          className={classes.logoTitle}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, type: "spring" }}
        >
          DevClash
        </motion.h1>

        <motion.p
          className={classes.tagline}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          {t("main_tagline")}
        </motion.p>

        {/* ✅ Buttons only if user NOT logged in */}
        {!token && (
          <motion.div
            className={classes.actions}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            <Button
              className={classes.glowBtn}
              size="large"
              onClick={() => navigate("/login")}
            >
              {t("join_clash")}
            </Button>

            <Button
              className={classes.outlinedBtn}
              size="large"
              onClick={() => navigate("/projects")}
            >
              {t("browse_challenges")}
            </Button>
          </motion.div>
        )}
      </motion.div>

      {/* Features */}
      <motion.ul
        className={classes.features}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.li className={classes.featureItem} variants={itemVariants}>
          <FaBolt className={classes.icon} />
          <div className={classes.featureText}>
            <h3>{t("fast_competitions_title")}</h3>
            <p>{t("fast_competitions_desc")}</p>
          </div>
        </motion.li>

        <motion.li className={classes.featureItem} variants={itemVariants}>
          <FaPaintBrush className={classes.icon} />
          <div className={classes.featureText}>
            <h3>{t("creative_projects_title")}</h3>
            <p>{t("creative_projects_desc")}</p>
          </div>
        </motion.li>

        <motion.li className={classes.featureItem} variants={itemVariants}>
          <FaTrophy className={classes.icon} />
          <div className={classes.featureText}>
            <h3>{t("earn_badges_title")}</h3>
            <p>{t("earn_badges_desc")}</p>
          </div>
        </motion.li>
      </motion.ul>
    </div>
  );
}

export default MainPage;
