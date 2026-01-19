import React from "react";
import {

  Toolbar,
  Container,
  Typography,
  Box,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Link,
  List,
  ListItem,
  Chip,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import "./PrivacyPolicy.css";

const PrivacyPolicy = () => {
  return (
    <>
      <Toolbar />

      <Container
        className="privacy-container"
        maxWidth="md"
        sx={{
          mt: "16px", // Adjust based on your navbar height
          px: 2,
          py: 4,
          color: "#2f4156",
          backgroundColor: "#f5f7fa",
          paddingTop: "30px",
        }}
      >
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h3"
            component="h1"
            gutterBottom
            sx={{
              fontWeight: "bold",
              fontSize: "25px",
              textAlign: "center",
            }}
          >
            Privacy Policy
          </Typography>
          <Typography
            variant="subtitle1"
            color="#2f4156"
            sx={{ textAlign: "center" }}
          >
            Last updated: May 02, 2025
          </Typography>
          <Typography variant="body1" paragraph sx={{ mt: 2 }}>
            This Privacy Policy describes Our policies and procedures on the
            collection, use and disclosure of Your information when You use the
            Service and tells You about Your privacy rights and how the law
            protects You.
          </Typography>
          <Typography variant="body1" paragraph>
            We use Your Personal data to provide and improve the Service. By
            using the Service, You agree to the collection and use of
            information in accordance with this Privacy Policy. This Privacy
            Policy has been created with the help of the Free Privacy Policy
            Generator.
          </Typography>
        </Box>

        {/* Interpretation and Definitions */}
        <Accordion
          defaultExpanded
          sx={{
            mb: 2,
            backgroundColor: "#c8d9e6",
            color: "#000",
            fontSize: "23px",
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Interpretation and Definitions
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ fontWeight: "bold" }}
            >
              Interpretation
            </Typography>
            <Typography variant="body2" paragraph>
              The words of which the initial letter is capitalized have meanings
              defined under the following conditions. The following definitions
              shall have the same meaning regardless of whether they appear in
              singular or in plural.
            </Typography>

            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ mt: 2, fontWeight: "bold" }}
            >
              Definitions
            </Typography>
            <Typography variant="body2" paragraph>
              For the purposes of this Privacy Policy:
            </Typography>

            <Box component="dl" sx={{ pl: 2 }}>
              <Typography
                component="dt"
                variant="body2"
                fontWeight="bold"
                sx={{ mt: 1 }}
              >
                -Account
              </Typography>
              <Typography
                component="dd"
                variant="body2"
                paragraph
                sx={{ ml: 2 }}
              >
                means a unique account created for You to access our Service or
                parts of our Service.
              </Typography>

              <Typography
                component="dt"
                variant="body2"
                fontWeight="bold"
                sx={{ mt: 1 }}
              >
                -Affiliate
              </Typography>
              <Typography
                component="dd"
                variant="body2"
                paragraph
                sx={{ ml: 2 }}
              >
                means an entity that controls, is controlled by or is under
                common control with a party, where "control" means ownership of
                50% or more of the shares, equity interest or other securities
                entitled to vote for election of directors or other managing
                authority.
              </Typography>

              <Typography
                component="dt"
                variant="body2"
                fontWeight="bold"
                sx={{ mt: 1 }}
              >
                -Application
              </Typography>
              <Typography
                component="dd"
                variant="body2"
                paragraph
                sx={{ ml: 2 }}
              >
                refers to Tasker, the software program provided by the Company.
              </Typography>

              <Typography
                component="dt"
                variant="body2"
                fontWeight="bold"
                sx={{ mt: 1 }}
              >
                -Company
              </Typography>
              <Typography
                component="dd"
                variant="body2"
                paragraph
                sx={{ ml: 2 }}
              >
                (referred to as either "the Company", "We", "Us" or "Our" in
                this Agreement) refers to Mastercode.
              </Typography>

              <Typography
                component="dt"
                variant="body2"
                fontWeight="bold"
                sx={{ mt: 1 }}
              >
                -Cookies
              </Typography>
              <Typography
                component="dd"
                variant="body2"
                paragraph
                sx={{ ml: 2 }}
              >
                are small files that are placed on Your computer, mobile device
                or any other device by a website, containing the details of Your
                browsing history on that website among its many uses.
              </Typography>

              <Typography
                component="dt"
                variant="body2"
                fontWeight="bold"
                sx={{ mt: 1 }}
              >
                -Country
              </Typography>
              <Typography
                component="dd"
                variant="body2"
                paragraph
                sx={{ ml: 2 }}
              >
                refers to: New York, United States
              </Typography>

              <Typography
                component="dt"
                variant="body2"
                fontWeight="bold"
                sx={{ mt: 1 }}
              >
                -Device
              </Typography>
              <Typography
                component="dd"
                variant="body2"
                paragraph
                sx={{ ml: 2 }}
              >
                means any device that can access the Service such as a computer,
                a cellphone or a digital tablet.
              </Typography>

              <Typography
                component="dt"
                variant="body2"
                fontWeight="bold"
                sx={{ mt: 1 }}
              >
                -Personal Data
              </Typography>
              <Typography
                component="dd"
                variant="body2"
                paragraph
                sx={{ ml: 2 }}
              >
                is any information that relates to an identified or identifiable
                individual.
              </Typography>

              <Typography
                component="dt"
                variant="body2"
                fontWeight="bold"
                sx={{ mt: 1 }}
              >
                -Service
              </Typography>
              <Typography
                component="dd"
                variant="body2"
                paragraph
                sx={{ ml: 2 }}
              >
                refers to the Application or the Website or both.
              </Typography>

              <Typography
                component="dt"
                variant="body2"
                fontWeight="bold"
                sx={{ mt: 1 }}
              >
                -Service Provider
              </Typography>
              <Typography
                component="dd"
                variant="body2"
                paragraph
                sx={{ ml: 2 }}
              >
                means any natural or legal person who processes the data on
                behalf of the Company. It refers to third-party companies or
                individuals employed by the Company to facilitate the Service,
                to provide the Service on behalf of the Company, to perform
                services related to the Service or to assist the Company in
                analyzing how the Service is used.
              </Typography>

              <Typography
                component="dt"
                variant="body2"
                fontWeight="bold"
                sx={{ mt: 1 }}
              >
                -Usage Data
              </Typography>
              <Typography
                component="dd"
                variant="body2"
                paragraph
                sx={{ ml: 2 }}
              >
                refers to data collected automatically, either generated by the
                use of the Service or from the Service infrastructure itself
                (for example, the duration of a page visit).
              </Typography>

              <Typography
                component="dt"
                variant="body2"
                fontWeight="bold"
                sx={{ mt: 1 }}
              >
                -Website
              </Typography>
              <Typography
                component="dd"
                variant="body2"
                paragraph
                sx={{ ml: 2 }}
              >
                refers to Mastercode, accessible from{" "}
                <Link
                  href="http://www.mastercode.com"
                  target="_blank"
                  rel="noopener"
                  sx={{ color: "white" }}
                >
                  www.mastercode.com
                </Link>
              </Typography>

              <Typography
                component="dt"
                variant="body2"
                fontWeight="bold"
                sx={{ mt: 1 }}
              >
                -You
              </Typography>
              <Typography
                component="dd"
                variant="body2"
                paragraph
                sx={{ ml: 2 }}
              >
                means the individual accessing or using the Service, or the
                company, or other legal entity on behalf of which such
                individual is accessing or using the Service, as applicable.
              </Typography>
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* Collecting and Using Your Personal Data */}
        <Accordion sx={{ mb: 2, backgroundColor: "#c8d9e6", color: "#000" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Collecting and Using Your Personal Data
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ fontWeight: "bold" }}
            >
              Types of Data Collected
            </Typography>

            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ mt: 2, fontWeight: "bold" }}
            >
              Personal Data
            </Typography>
            <Typography variant="body2" paragraph>
              While using Our Service, We may ask You to provide Us with certain
              personally identifiable information that can be used to contact or
              identify You. Personally identifiable information may include, but
              is not limited to:
            </Typography>
            <List dense>
              <ListItem>
                <Typography variant="body2">• Email address</Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">
                  • First name and last name
                </Typography>
              </ListItem>
            </List>

            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ mt: 2, fontWeight: "bold" }}
            >
              Usage Data
            </Typography>
            <Typography variant="body2" paragraph>
              Usage Data is collected automatically when using the Service.
            </Typography>
            <Typography variant="body2" paragraph>
              Usage Data may include information such as Your Device's Internet
              Protocol address (e.g. IP address), browser type, browser version,
              the pages of our Service that You visit, the time and date of Your
              visit, the time spent on those pages, unique device identifiers
              and other diagnostic data.
            </Typography>
            <Typography variant="body2" paragraph>
              When You access the Service by or through a mobile device, We may
              collect certain information automatically, including, but not
              limited to, the type of mobile device You use, Your mobile device
              unique ID, the IP address of Your mobile device, Your mobile
              operating system, the type of mobile Internet browser You use,
              unique device identifiers and other diagnostic data.
            </Typography>
            <Typography variant="body2" paragraph>
              We may also collect information that Your browser sends whenever
              You visit our Service or when You access the Service by or through
              a mobile device.
            </Typography>
          </AccordionDetails>
        </Accordion>

        {/* Tracking Technologies and Cookies */}
        <Accordion sx={{ mb: 2, backgroundColor: "#c8d9e6", color: "#000" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Tracking Technologies and Cookies
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" paragraph>
              We use Cookies and similar tracking technologies to track the
              activity on Our Service and store certain information. Tracking
              technologies used are beacons, tags, and scripts to collect and
              track information and to improve and analyze Our Service. The
              technologies We use may include:
            </Typography>
            <List dense>
              <ListItem>
                <Typography variant="body2">
                  •{" "}
                  <Box component="span" fontWeight="bold">
                    Cookies or Browser Cookies.
                  </Box>{" "}
                  A cookie is a small file placed on Your Device. You can
                  instruct Your browser to refuse all Cookies or to indicate
                  when a Cookie is being sent. However, if You do not accept
                  Cookies, You may not be able to use some parts of our Service.
                  Unless you have adjusted Your browser setting so that it will
                  refuse Cookies, our Service may use Cookies.
                </Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">
                  •{" "}
                  <Box component="span" fontWeight="bold">
                    Web Beacons.
                  </Box>{" "}
                  Certain sections of our Service and our emails may contain
                  small electronic files known as web beacons (also referred to
                  as clear gifs, pixel tags, and single-pixel gifs) that permit
                  the Company, for example, to count users who have visited
                  those pages or opened an email and for other related website
                  statistics (for example, recording the popularity of a certain
                  section and verifying system and server integrity).
                </Typography>
              </ListItem>
            </List>
            <Typography variant="body2" paragraph>
              Cookies can be "Persistent" or "Session" Cookies. Persistent
              Cookies remain on Your personal computer or mobile device when You
              go offline, while Session Cookies are deleted as soon as You close
              Your web browser. Learn more about cookies on the Free Privacy
              Policy website article.
            </Typography>
            <Typography variant="body2" paragraph>
              We use both Session and Persistent Cookies for the purposes set
              out below:
            </Typography>

            <Box sx={{ mt: 2, mb: 2 }}>
              <Chip
                label="Necessary / Essential Cookies"
                color="primary"
                sx={{ mb: 1 }}
              />
              <Typography variant="body2">
                <Box component="span" fontWeight="bold">
                  Type:
                </Box>{" "}
                Session Cookies
              </Typography>
              <Typography variant="body2">
                <Box component="span" fontWeight="bold">
                  Administered by:
                </Box>{" "}
                Us
              </Typography>
              <Typography variant="body2" paragraph>
                <Box component="span" fontWeight="bold">
                  Purpose:
                </Box>{" "}
                These Cookies are essential to provide You with services
                available through the Website and to enable You to use some of
                its features. They help to authenticate users and prevent
                fraudulent use of user accounts. Without these Cookies, the
                services that You have asked for cannot be provided, and We only
                use these Cookies to provide You with those services.
              </Typography>
            </Box>

            <Box sx={{ mt: 2, mb: 2 }}>
              <Chip
                label="Cookies Policy / Notice Acceptance Cookies"
                color="primary"
                sx={{ mb: 1 }}
              />
              <Typography variant="body2">
                <Box component="span" fontWeight="bold">
                  Type:
                </Box>{" "}
                Persistent Cookies
              </Typography>
              <Typography variant="body2">
                <Box component="span" fontWeight="bold">
                  Administered by:
                </Box>{" "}
                Us
              </Typography>
              <Typography variant="body2" paragraph>
                <Box component="span" fontWeight="bold">
                  Purpose:
                </Box>{" "}
                These Cookies identify if users have accepted the use of cookies
                on the Website.
              </Typography>
            </Box>

            <Box sx={{ mt: 2, mb: 2 }}>
              <Chip
                label="Functionality Cookies"
                color="primary"
                sx={{ mb: 1 }}
              />
              <Typography variant="body2">
                <Box component="span" fontWeight="bold">
                  Type:
                </Box>{" "}
                Persistent Cookies
              </Typography>
              <Typography variant="body2">
                <Box component="span" fontWeight="bold">
                  Administered by:
                </Box>{" "}
                Us
              </Typography>
              <Typography variant="body2" paragraph>
                <Box component="span" fontWeight="bold">
                  Purpose:
                </Box>{" "}
                These Cookies allow us to remember choices You make when You use
                the Website, such as remembering your login details or language
                preference. The purpose of these Cookies is to provide You with
                a more personal experience and to avoid You having to re-enter
                your preferences every time You use the Website.
              </Typography>
            </Box>

            <Typography variant="body2" paragraph>
              For more information about the cookies we use and your choices
              regarding cookies, please visit our Cookies Policy or the Cookies
              section of our Privacy Policy.
            </Typography>
          </AccordionDetails>
        </Accordion>

        {/* Use of Your Personal Data */}
        <Accordion sx={{ mb: 2, backgroundColor: "#c8d9e6", color: "#000" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Use of Your Personal Data
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" paragraph>
              The Company may use Personal Data for the following purposes:
            </Typography>
            <List dense>
              <ListItem>
                <Typography variant="body2">
                  • To provide and maintain our Service, including to monitor
                  the usage of our Service.
                </Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">
                  • To manage Your Account: to manage Your registration as a
                  user of the Service. The Personal Data You provide can give
                  You access to different functionalities of the Service that
                  are available to You as a registered user.
                </Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">
                  • For the performance of a contract: the development,
                  compliance and undertaking of the purchase contract for the
                  products, items or services You have purchased or of any other
                  contract with Us through the Service.
                </Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">
                  • To contact You: To contact You by email, telephone calls,
                  SMS, or other equivalent forms of electronic communication,
                  such as a mobile application's push notifications regarding
                  updates or informative communications related to the
                  functionalities, products or contracted services, including
                  the security updates, when necessary or reasonable for their
                  implementation.
                </Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">
                  • To provide You with news, special offers and general
                  information about other goods, services and events which we
                  offer that are similar to those that you have already
                  purchased or enquired about unless You have opted not to
                  receive such information.
                </Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">
                  • To manage Your requests: To attend and manage Your requests
                  to Us.
                </Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">
                  • For business transfers: We may use Your information to
                  evaluate or conduct a merger, divestiture, restructuring,
                  reorganization, dissolution, or other sale or transfer of some
                  or all of Our assets, whether as a going concern or as part of
                  bankruptcy, liquidation, or similar proceeding, in which
                  Personal Data held by Us about our Service users is among the
                  assets transferred.
                </Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">
                  • For other purposes: We may use Your information for other
                  purposes, such as data analysis, identifying usage trends,
                  determining the effectiveness of our promotional campaigns and
                  to evaluate and improve our Service, products, services,
                  marketing and your experience.
                </Typography>
              </ListItem>
            </List>

            <Typography variant="body2" paragraph sx={{ mt: 2 }}>
              We may share Your personal information in the following
              situations:
            </Typography>
            <List dense>
              <ListItem>
                <Typography variant="body2">
                  •{" "}
                  <Box component="span" fontWeight="bold">
                    With Service Providers:
                  </Box>{" "}
                  We may share Your personal information with Service Providers
                  to monitor and analyze the use of our Service, to contact You.
                </Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">
                  •{" "}
                  <Box component="span" fontWeight="bold">
                    For business transfers:
                  </Box>{" "}
                  We may share or transfer Your personal information in
                  connection with, or during negotiations of, any merger, sale
                  of Company assets, financing, or acquisition of all or a
                  portion of Our business to another company.
                </Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">
                  •{" "}
                  <Box component="span" fontWeight="bold">
                    With Affiliates:
                  </Box>{" "}
                  We may share Your information with Our affiliates, in which
                  case we will require those affiliates to honor this Privacy
                  Policy. Affiliates include Our parent company and any other
                  subsidiaries, joint venture partners or other companies that
                  We control or that are under common control with Us.
                </Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">
                  •{" "}
                  <Box component="span" fontWeight="bold">
                    With business partners:
                  </Box>{" "}
                  We may share Your information with Our business partners to
                  offer You certain products, services or promotions.
                </Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">
                  •{" "}
                  <Box component="span" fontWeight="bold">
                    With other users:
                  </Box>{" "}
                  when You share personal information or otherwise interact in
                  the public areas with other users, such information may be
                  viewed by all users and may be publicly distributed outside.
                </Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">
                  •{" "}
                  <Box component="span" fontWeight="bold">
                    With Your consent:
                  </Box>{" "}
                  We may disclose Your personal information for any other
                  purpose with Your consent.
                </Typography>
              </ListItem>
            </List>
          </AccordionDetails>
        </Accordion>

        {/* Retention of Your Personal Data */}
        <Accordion sx={{ mb: 2, backgroundColor: "#c8d9e6", color: "#000" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Retention of Your Personal Data
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" paragraph>
              The Company will retain Your Personal Data only for as long as is
              necessary for the purposes set out in this Privacy Policy. We will
              retain and use Your Personal Data to the extent necessary to
              comply with our legal obligations (for example, if we are required
              to retain your data to comply with applicable laws), resolve
              disputes, and enforce our legal agreements and policies.
            </Typography>
            <Typography variant="body2" paragraph>
              The Company will also retain Usage Data for internal analysis
              purposes. Usage Data is generally retained for a shorter period of
              time, except when this data is used to strengthen the security or
              to improve the functionality of Our Service, or We are legally
              obligated to retain this data for longer time periods.
            </Typography>
          </AccordionDetails>
        </Accordion>

        {/* Transfer of Your Personal Data */}
        <Accordion sx={{ mb: 2, backgroundColor: "#c8d9e6", color: "#000" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Transfer of Your Personal Data
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" paragraph>
              Your information, including Personal Data, is processed at the
              Company's operating offices and in any other places where the
              parties involved in the processing are located. It means that this
              information may be transferred to — and maintained on — computers
              located outside of Your state, province, country or other
              governmental jurisdiction where the data protection laws may
              differ than those from Your jurisdiction.
            </Typography>
            <Typography variant="body2" paragraph>
              Your consent to this Privacy Policy followed by Your submission of
              such information represents Your agreement to that transfer.
            </Typography>
            <Typography variant="body2" paragraph>
              The Company will take all steps reasonably necessary to ensure
              that Your data is treated securely and in accordance with this
              Privacy Policy and no transfer of Your Personal Data will take
              place to an organization or a country unless there are adequate
              controls in place including the security of Your data and other
              personal information.
            </Typography>
          </AccordionDetails>
        </Accordion>

        {/* Delete Your Personal Data */}
        <Accordion sx={{ mb: 2, backgroundColor: "#c8d9e6", color: "#000" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Delete Your Personal Data
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" paragraph>
              You have the right to delete or request that We assist in deleting
              the Personal Data that We have collected about You.
            </Typography>
            <Typography variant="body2" paragraph>
              Our Service may give You the ability to delete certain information
              about You from within the Service.
            </Typography>
            <Typography variant="body2" paragraph>
              You may update, amend, or delete Your information at any time by
              signing in to Your Account, if you have one, and visiting the
              account settings section that allows you to manage Your personal
              information. You may also contact Us to request access to,
              correct, or delete any personal information that You have provided
              to Us.
            </Typography>
            <Typography variant="body2" paragraph>
              Please note, however, that We may need to retain certain
              information when we have a legal obligation or lawful basis to do
              so.
            </Typography>
          </AccordionDetails>
        </Accordion>

        {/* Disclosure of Your Personal Data */}
        <Accordion sx={{ mb: 2, backgroundColor: "#c8d9e6", color: "#000" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Disclosure of Your Personal Data
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ fontWeight: "bold" }}
            >
              Business Transactions
            </Typography>
            <Typography variant="body2" paragraph>
              If the Company is involved in a merger, acquisition or asset sale,
              Your Personal Data may be transferred. We will provide notice
              before Your Personal Data is transferred and becomes subject to a
              different Privacy Policy.
            </Typography>

            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ mt: 2, fontWeight: "bold" }}
            >
              Law enforcement
            </Typography>
            <Typography variant="body2" paragraph>
              Under certain circumstances, the Company may be required to
              disclose Your Personal Data if required to do so by law or in
              response to valid requests by public authorities (e.g. a court or
              a government agency).
            </Typography>

            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ mt: 2, fontWeight: "bold" }}
            >
              Other legal requirements
            </Typography>
            <Typography variant="body2" paragraph>
              The Company may disclose Your Personal Data in the good faith
              belief that such action is necessary to:
            </Typography>
            <List dense>
              <ListItem>
                <Typography variant="body2">
                  • Comply with a legal obligation
                </Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">
                  • Protect and defend the rights or property of the Company
                </Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">
                  • Prevent or investigate possible wrongdoing in connection
                  with the Service
                </Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">
                  • Protect the personal safety of Users of the Service or the
                  public
                </Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">
                  • Protect against legal liability
                </Typography>
              </ListItem>
            </List>
          </AccordionDetails>
        </Accordion>

        {/* Security of Your Personal Data */}
        <Accordion sx={{ mb: 2, backgroundColor: "#c8d9e6", color: "#000" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Security of Your Personal Data
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" paragraph>
              The security of Your Personal Data is important to Us, but
              remember that no method of transmission over the Internet, or
              method of electronic storage is 100% secure. While We strive to
              use commercially acceptable means to protect Your Personal Data,
              We cannot guarantee its absolute security.
            </Typography>
          </AccordionDetails>
        </Accordion>

        {/* Children's Privacy */}
        <Accordion sx={{ mb: 2, backgroundColor: "#c8d9e6", color: "#000" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Children's Privacy
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" paragraph>
              Our Service does not address anyone under the age of 13. We do not
              knowingly collect personally identifiable information from anyone
              under the age of 13. If You are a parent or guardian and You are
              aware that Your child has provided Us with Personal Data, please
              contact Us. If We become aware that We have collected Personal
              Data from anyone under the age of 13 without verification of
              parental consent, We take steps to remove that information from
              Our servers.
            </Typography>
            <Typography variant="body2" paragraph>
              If We need to rely on consent as a legal basis for processing Your
              information and Your country requires consent from a parent, We
              may require Your parent's consent before We collect and use that
              information.
            </Typography>
          </AccordionDetails>
        </Accordion>

        {/* Links to Other Websites */}
        <Accordion sx={{ mb: 2, backgroundColor: "#c8d9e6", color: "#000" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Links to Other Websites
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" paragraph>
              Our Service may contain links to other websites that are not
              operated by Us. If You click on a third party link, You will be
              directed to that third party's site. We strongly advise You to
              review the Privacy Policy of every site You visit.
            </Typography>
            <Typography variant="body2" paragraph>
              We have no control over and assume no responsibility for the
              content, privacy policies or practices of any third party sites or
              services.
            </Typography>
          </AccordionDetails>
        </Accordion>

        {/* Changes to this Privacy Policy */}
        <Accordion sx={{ mb: 2, backgroundColor: "#c8d9e6", color: "#000" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Changes to this Privacy Policy
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" paragraph>
              We may update Our Privacy Policy from time to time. We will notify
              You of any changes by posting the new Privacy Policy on this page.
            </Typography>
            <Typography variant="body2" paragraph>
              We will let You know via email and/or a prominent notice on Our
              Service, prior to the change becoming effective and update the
              "Last updated" date at the top of this Privacy Policy.
            </Typography>
            <Typography variant="body2" paragraph>
              You are advised to review this Privacy Policy periodically for any
              changes. Changes to this Privacy Policy are effective when they
              are posted on this page.
            </Typography>
          </AccordionDetails>
        </Accordion>

        {/* Contact Us */}
        <Box sx={{ mt: 4, p: 3, bgcolor: "transparent", borderRadius: 1 }}>
          <Typography
            variant="h5"
            component="h2"
            gutterBottom
            sx={{ fontWeight: "bold" }}
          >
            Contact Us
          </Typography>
          <Typography variant="body1" paragraph>
            If you have any questions about this Privacy Policy, You can contact
            us:
          </Typography>
          <List>
            <ListItem sx={{ py: 0 }}>
              <Typography variant="body1">
                By email:{" "}
                <Link href="mailto:Techsupport@mastercode.com" color="primary">
                  Techsupport@mastercode.com
                </Link>
              </Typography>
            </ListItem>
          </List>
        </Box>
      </Container>
    </>
  );
};

export default PrivacyPolicy;
