import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../API/apiConfig";

export const fetchShowCategory = createAsyncThunk(
  "auth/fetchShowCategory",
  async (userProjectId, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        throw new Error("No authentication token found");
      }
      if (isNaN(userProjectId)) {
        throw new Error("Invalid project ID");
      }
      const response = await api.get(`/user-projects/${userProjectId}`, {
        headers: {
          Accept: "application/json",
          "Accept-Language": "en",
        },
      });
      console.log("Fetch Show Category Success:", {
        status: response.status,
        contentType: response.headers["content-type"],
        url: response.config.url,
        data: response.data,
      });
      if (response.status !== 200) {
        throw new Error("Failed to fetch project details");
      }
      return response.data.data || response.data;
    } catch (error) {
      console.log("Fetch Show Category Error:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch project details" }
      );
    }
  }
);

export const fetchTopRanking = createAsyncThunk(
  "auth/fetchTopRanking",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/ranking/top", {
        headers: {
          Accept: "application/json",
          "Accept-Language": "en",
        },
      });
      console.log("Fetch Top Ranking Success:", {
        status: response.status,
        contentType: response.headers["content-type"],
        url: response.config.url,
        data: response.data,
      });
      if (response.status !== 200) {
        throw new Error("Failed to fetch top ranking");
      }
      const data = Array.isArray(response.data) ? response.data : response.data.data || [];
      return data;
      // data.map(user => ({
      //   id: user.id,
      //   url_img: user.avatar || user.url_img || "",
      //   name: user.name,
      //   xp: user.xp || "0",
      //   email: user.email,
      // }));
    } catch (error) {
      console.log("Fetch Top Ranking Error:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch top ranking" }
      );
    }
  }
);

export const markNotificationAsRead = createAsyncThunk(
  "auth/markNotificationAsRead",
  async (notificationId, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        throw new Error("No authentication token found");
      }
      if (isNaN(notificationId)) {
        throw new Error("Invalid notification ID");
      }
      const response = await api.post(
        `/notifications/${notificationId}/mark-as-read`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }
      );
      console.log("Mark Notification As Read Success:", {
        status: response.status,
        contentType: response.headers["content-type"],
        url: response.config.url,
        data: response.data,
      });
      if (response.status !== 200 && response.status !== 201) {
        throw new Error("Failed to mark notification as read");
      }
      return { notificationId, data: response.data };
    } catch (error) {
      console.log("Mark Notification As Read Error:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to mark notification as read" }
      );
    }
  }
);
// Thunk to fetch unread notifications
export const fetchNotifications = createAsyncThunk(
  "auth/fetchNotifications",
  async (_, { rejectWithValue, getState }) => {
    try {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        throw new Error("No authentication token found");
      }
      const userId = getState().auth.user?.id || localStorage.getItem("user_id");
      if (!userId) {
        throw new Error("No user ID found");
      }
      if (isNaN(userId)) {
        throw new Error("Invalid user ID");
      }
      const response = await api.get(`/users/${userId}/notifications/unread`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
          "Accept-Language": "en",
        },
      });
      console.log("Fetch Notifications Success:", {
        status: response.status,
        contentType: response.headers["content-type"],
        url: response.config.url,
        data: response.data,
      });
      if (response.status !== 200) {
        throw new Error("Failed to fetch notifications");
      }
      const data = Array.isArray(response.data) ? response.data : response.data || [];
      return data;
    } catch (error) {
      console.log("Fetch Notifications Error:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch notifications" }
      );
    }
  }
);

// Thunk to fetch number of unread notifications
export const fetchNumberOfNotifications = createAsyncThunk(
  "auth/fetchNumberOfNotifications",
  async (_, { rejectWithValue, getState }) => {
    try {
      const userId = getState().auth.user?.id || localStorage.getItem("user_id");
      if (!userId) {
        throw new Error("No user ID found");
      }
      if (isNaN(userId)) {
        throw new Error("Invalid user ID");
      }
      const response = await api.get(`/users/${userId}/notificationscount/unread`, {
        headers: {
          Accept: "application/json",
          "Accept-Language": "en",
        },
      });
      console.log("Fetch Number of Notifications Success:", {
        status: response.status,
        contentType: response.headers["content-type"],
        url: response.config.url,
        data: response.data,
      });
      if (response.status !== 200) {
        throw new Error("Failed to fetch number of notifications");
      }
      const count = typeof response.data === 'number' ? response.data : response.data.data.unread_count || 0;
      return count;
    } catch (error) {
      console.log("Fetch Number of Notifications Error:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch number of notifications" }
      );
    }
  }
);

// Thunk to make a user an admin
export const addToAdmin = createAsyncThunk(
  "auth/addToAdmin",
  async (userId, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        throw new Error("No authentication token found");
      }
      if (isNaN(userId)) {
        throw new Error("Invalid user ID");
      }
      const response = await api.post(`/users/${userId}/make-admin`, {}, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          // Accept: "application/json",
        },
      });
      console.log("Add To Admin Response:", {
        status: response.status,
        contentType: response.headers["content-type"],
        url: response.config.url,
        data: response.data,
      });
      if (response.status !== 200 && response.status !== 201) {
        throw new Error("Failed to make user admin");
      }
      console.log("Add To Admin Success:", response.data);
      return response.data;
    } catch (error) {
      console.log("Add To Admin Error:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to make user admin" }
      );
    }
  }
);

// Thunk to make an admin a regular user
export const makeUser = createAsyncThunk(
  "auth/makeUser",
  async (userId, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        throw new Error("No authentication token found");
      }
      if (isNaN(userId)) {
        throw new Error("Invalid user ID");
      }
      const response = await api.post(`/users/${userId}/make-user`, {}, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });
      console.log("Make User Response:", {
        status: response.status,
        contentType: response.headers["content-type"],
        url: response.config.url,
        data: response.data,
      });
      if (response.status !== 200 && response.status !== 201) {
        throw new Error("Failed to make user a regular user");
      }
      console.log("Make User Success:", response.data);
      return response.data;
    } catch (error) {
      console.log("Make User Error:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to make user a regular user" }
      );
    }
  }
);

// Thunk to fetch all users
export const fetchAllUsers = createAsyncThunk(
  "auth/fetchAllUsers",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        throw new Error("No authentication token found");
      }
      const response = await api.get("/userss", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          Accept: "application/json",
          "Accept-Language": "en",
        },
      });
      console.log("Fetch All Users Response:", {
        status: response.status,
        contentType: response.headers["content-type"],
        url: response.config.url,
      });
      if (response.status !== 200) {
        throw new Error("Failed to fetch all users");
      }
      const data = response.data;
      console.log("Fetch All Users Success:", data);
      return Array.isArray(data) ? data : data.data || [];
    } catch (error) {
      console.log("Fetch All Users Error:", {
        message: error.message,
        stack: error.stack,
      });
      return rejectWithValue({
        message: error.message || "Failed to fetch all users",
      });
    }
  }
);

// Thunk to fetch all users
export const fetchAllAdmin = createAsyncThunk(
  "auth/fetchAllAdmin",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        throw new Error("No authentication token found");
      }
      const response = await api.get("/getadmins", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          // Accept: "application/json",
          // "Accept-Language": "en",
        },
      });
      console.log("Fetch All Admin Response:", {
        status: response.status,
        contentType: response.headers["content-type"],
        url: response.config.url,
      });
      if (response.status !== 200) {
        throw new Error("Failed to fetch all admin");
      }
      const data = response.data;
      console.log("Fetch All Admin Success:", data);
      return Array.isArray(data) ? data.admins : data.admins || [];
    } catch (error) {
      console.log("Fetch All Admin Error:", {
        message: error.message,
        stack: error.stack,
      });
      return rejectWithValue({
        message: error.message || "Failed to fetch all admin",
      });
    }
  }
);

// Updated addBadge thunk
export const addBadge = createAsyncThunk(
  "auth/addBadge",
  async (badgeData, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("Title", badgeData.Title);
      if (badgeData.Icon) {
        formData.append("Icon", badgeData.Icon);
      }
      formData.append("Criteria", badgeData.Criteria);
      formData.append(
        "title_translations[en]",
        badgeData.title_translations?.en || ""
      );
      formData.append(
        "title_translations[ar]",
        badgeData.title_translations?.ar || ""
      );
      formData.append(
        "criteria_translations[en]",
        badgeData.criteria_translations?.en || ""
      );
      formData.append(
        "criteria_translations[ar]",
        badgeData.criteria_translations?.ar || ""
      );
      const response = await api.post("/badges", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Accept: "application/json",
        },
      });
      console.log("Badge added successfully:", response.data);
      return response.data;
    } catch (error) {
      console.log("Add Badge Error:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to add badge" }
      );
    }
  }
);

/* --- User / Profile --- */
export const fetchUserData = createAsyncThunk(
  "auth/fetchUserData",
  async (_, { rejectWithValue }) => {
    try {
      const id = localStorage.getItem("user_id");
      const token = localStorage.getItem("auth_token");
      if (!token) {
        throw new Error("No authentication token found");
      }
      const response = await api.get(`/users/${id}`, {
        headers: {
          Accept: "application/json",
          "Accept-Language": "en",
        },
      });
      console.log("Fetch User Data Response:", {
        status: response.status,
        contentType: response.headers["content-type"],
        url: response.config.url,
      });
      if (response.status !== 200) {
        throw new Error("Failed to fetch user data");
      }
      const data = response.data;
      console.log("Fetch User Data Success:", data);
      return data.data || data;
    } catch (error) {
      console.log("Fetch User Data Error:", {
        message: error.message,
        stack: error.stack,
      });
      return rejectWithValue({
        message: error.message || "Failed to fetch user data",
      });
    }
  }
);

export const fetchProfileData = createAsyncThunk(
  "auth/fetchProfileData",
  async (_, { rejectWithValue, getState }) => {
    try {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        throw new Error("No authentication token found");
      }
      const response = await api.get("/profile", {
        headers: {
          Accept: "application/json",
          "Accept-Language": "en",
        },
      });
      console.log("Fetch Profile Data Response:", {
        status: response.status,
        contentType: response.headers["content-type"],
        url: response.config.url,
      });
      if (response.status !== 200) {
        throw new Error("Failed to fetch profile data");
      }
      const data = response.data;
      console.log("Fetch Profile Data Success:", data);
      return data.data || data;
    } catch (error) {
      console.log("Fetch Profile Data Error:", {
        message: error.message,
        stack: error.stack,
      });
      return rejectWithValue({
        message: error.message || "Failed to fetch profile data",
      });
    }
  }
);

export const updateProfileData = createAsyncThunk(
  "auth/updateProfileData",
  async ({ name, Avatar, Biography }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        throw new Error("No authentication token found");
      }
      const formData = new FormData();
      if (name) formData.append("name", name);
      if (Avatar) formData.append("Avatar", Avatar);
      if (Biography) formData.append("Biography", Biography);

      const response = await api.post("/profile", formData, {
        headers: {
          Accept: "application/json",
          "Content-Type": "multipart/form-data",
        },
      });
      console.log("Update Profile Data Response:", {
        status: response.status,
        contentType: response.headers["content-type"],
        url: response.config.url,
      });
      if (response.status !== 200) {
        throw new Error("Failed to update profile data");
      }
      const data = response.data;
      console.log("Update Profile Data Success:", data);
      localStorage.setItem("avatar", data.data?.Avatar || data.Avatar);
      return data.data || data;
    } catch (error) {
      console.log("Update Profile Data Error:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to update profile data" }
      );
    }
  }
);

/* --- Auth --- */
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await api.post("/login", { email, password });
      localStorage.setItem("auth_token", response.data.token);
      localStorage.setItem("user_id", response.data.user.id);
      localStorage.setItem("isAdmin", response.data.user.Is_Admin);
      localStorage.setItem("avatar", response.data.user.Avatar);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Login failed" }
      );
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (
    { name, email, password, password_confirmation },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.post("/register", {
        name,
        email,
        password,
        password_confirmation,
      });
      localStorage.setItem("auth_token", response.data.token);
      localStorage.setItem("user_id", response.data.user.id);
      localStorage.setItem("isAdmin", response.data.user.Is_Admin);
      localStorage.setItem("avatar", response.data.user.Avatar);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Registration failed" }
      );
    }
  }
);

export const logoutUser = createAsyncThunk(
  "auth/logoutUser",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.post("/logout");
      localStorage.removeItem("auth_token");
      localStorage.removeItem("user_id");
      localStorage.removeItem("isAdmin");
      localStorage.removeItem("avatar");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Logout failed" }
      );
    }
  }
);

/* --- Misc --- */
export const changePassword = createAsyncThunk(
  "auth/changePassword",
  async (
    { current_password, new_password, new_password_confirmation },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.post("/change-password", {
        current_password,
        new_password,
        new_password_confirmation,
      });
      console.log("Success Response:", response.data);
      return response.data;
    } catch (error) {
      console.log("Change Password Error:", error);
      const errorData = error.response?.data || {
        message: "Password change failed",
      };
      console.log("Error Response:", errorData);
      return rejectWithValue(errorData);
    }
  }
);

export const deleteAccount = createAsyncThunk(
  "auth/deleteAccount",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        throw new Error("No authentication token found");
      }
      const response = await api.delete("/user");
      console.log("Delete Account Response:", {
        status: response.status,
        contentType: response.headers["content-type"],
      });
      localStorage.removeItem("auth_token");
      localStorage.removeItem("user_id");
      localStorage.removeItem("isAdmin");
      localStorage.removeItem("avatar");
      return response.data;
    } catch (error) {
      console.log("Delete Account Error:", error.message);
      return rejectWithValue(
        error.response?.data || { message: "Account deletion failed" }
      );
    }
  }
);

/* --- Badges --- */
export const fetchBadges = createAsyncThunk(
  "auth/fetchBadges",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/badges", {
        headers: {
          Accept: "application/json",
          "Accept-Language": "en",
        },
      });
      console.log("Fetch Badges Success:", response.data);
      return Array.isArray(response.data)
        ? response.data
        : response.data.data || [];
    } catch (error) {
      console.log("Fetch Badges Error:", {
        message: error.message,
        stack: error.stack,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch badges" }
      );
    }
  }
);

export const userBadges = createAsyncThunk(
  "auth/userBadges",
  async (_, { rejectWithValue, getState }) => {
    try {
      const userId =
        getState().auth.user?.id || localStorage.getItem("user_id");
      if (!userId) {
        throw new Error("No user id found");
      }
      const response = await api.get(`/users/${userId}/badges`, {
        headers: {
          Accept: "application/json",
          "Accept-Language": "en",
        },
      });
      console.log("Fetch User Badges Success:", response.data);
      return response.data.data || response.data;
    } catch (error) {
      console.log("Fetch User Badges Error:", {
        message: error.message,
        stack: error.stack,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch badges" }
      );
    }
  }
);

/* --- Projects/Problems --- */
export const fetchProblem = createAsyncThunk(
  "auth/fetchProblem",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/projects", {
        headers: {
          Accept: "application/json",
          "Accept-Language": "en",
        },
      });
      console.log("Fetch Problem Success:", response.data);
      return Array.isArray(response.data)
        ? response.data
        : response.data.data || [];
    } catch (error) {
      console.log("Fetch Problem Error:", {
        message: error.message,
        stack: error.stack,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch Problem" }
      );
    }
  }
);

export const fetchProblemDetail = createAsyncThunk(
  "auth/fetchProblemDetail",
  async (problemId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/projects/${problemId}`, {
        headers: {
          Accept: "application/json",
          "Accept-Language": "en",
        },
      });
      console.log("Fetch ProblemDetail Success:", response.data);
      return response.data.data || response.data;
    } catch (error) {
      console.log("Fetch ProblemDetail Error:", {
        message: error.message,
        stack: error.stack,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch problem details" }
      );
    }
  }
);

export const fetchReviewProjectDetail = createAsyncThunk(
  "auth/fetchReviewProjectDetail",
  async (ReviewId, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        throw new Error("No authentication token found");
      }
      const response = await api.get(`/projects/review/${ReviewId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
          // "Accept-Language": "en",
        },
      });
      console.log("Fetch ReviewProjectDetail Success:", response.data);
      return response.data.data || response.data;
    } catch (error) {
      console.log("Fetch ReviewProjectDetail Error:", {
        message: error.message,
        stack: error.stack,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch Review Project Detail" }
      );
    }
  }
);

// Thunk to submit project review
export const fetchReview = createAsyncThunk(
  "auth/fetchReview",
  async ({ projectId, reviewData }, { rejectWithValue, getState }) => {
    try {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        throw new Error("No authentication token found");
      }
      const response = await api.post(`/projects/review/${projectId}`, reviewData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });
      console.log("Submit Review Success:", {
        status: response.status,
        contentType: response.headers["content-type"],
        url: response.config.url,
        data: response.data,
      });
      if (response.status !== 200) {
        throw new Error("Failed to submit review");
      }
      return response.data.message || "Review submitted successfully";
    } catch (error) {
      console.log("Submit Review Error:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to submit review" }
      );
    }
  }
);

export const selectProject = createAsyncThunk(
  "auth/selectProject",
  async (
    { project_id, programming_language_id, platform_id,framework_id },
    { rejectWithValue }
  ) => {
    try {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        throw new Error("No authentication token found");
      }
      if (isNaN(project_id)) {
        throw new Error("Invalid project ID");
      }
      if (isNaN(programming_language_id)) {
        throw new Error("Invalid programming language ID");
      }
      if (isNaN(platform_id)) {
        throw new Error("Invalid platform ID");
      }
      if (isNaN(framework_id)) {
        throw new Error("Invalid platform ID");
      }
      const response = await api.post(
        "/projects",
        {
          project_id,
          programming_language_id,
          platform_id,
          framework_id,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }
      );
      console.log("Select Project Response:", {
        status: response.status,
        contentType: response.headers["content-type"],
        url: response.config.url,
        data: response.data,
      });
      if (response.status !== 200 && response.status !== 201) {
        throw new Error("Failed to select project");
      }
      console.log("Select Project Success:", response.data);
      return response.data;
    } catch (error) {
      console.log("Select Project Error:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.errors?.project_id?.[0] ||
        error.response?.data?.errors?.programming_language_id?.[0] ||
        error.response?.data?.errors?.framework_id?.[0] ||
        error.response?.data?.errors?.platform_id?.[0] ||
        error.message ||
        "Failed to select project";
      return rejectWithValue({ message: errorMessage });
    }
  }
);

export const addProject = createAsyncThunk(
  "auth/addProject",
  async (projectData, { rejectWithValue }) => {
    try {
      const response = await api.post(
        "/projectsadmin",
        {
          title_translations: projectData.title_translations,
          short_description_translations:
            projectData.short_description_translations,
          long_description_translations:
            projectData.long_description_translations,
          difficulty_translations: projectData.difficulty_translations,
          Title: projectData.Title,
          ShortDescription: projectData.ShortDescription,
          LongDescription: projectData.LongDescription,
          TimeLimit: projectData.TimeLimit,
          Difficulty: projectData.Difficulty,
          XPReward: projectData.XPReward,
          ExtraXP: projectData.ExtraXP,
          framework_id: projectData.framework_id,
          programming_language_id: projectData.programming_language_id,
          platform_id: projectData.platform_id,
        },
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );
      console.log("Project added successfully:", response.data);
      return response.data;
    } catch (error) {
      console.log("Add Project Error:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to add project" }
      );
    }
  }
);

export const fetchAdminProject = createAsyncThunk(
  "auth/fetchAdminProject",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/projecttechnologies");
      console.log("Fetch AdminProject Success:", response.data);
      return Array.isArray(response.data)
        ? response.data
        : response.data.data || [];
    } catch (error) {
      console.log("Fetch AdminProject Error:", {
        message: error.message,
        stack: error.stack,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch Admin Project" }
      );
    }
  }
);

export const updateProject = createAsyncThunk(
  "auth/updateProject",
  async ({ id, projectData }, { rejectWithValue }) => {
    try {
      const response = await api.post(`/projectsadmin/${id}`, projectData);
      console.log("Project updated successfully:", response.data);
      return response.data;
    } catch (error) {
      console.log("Update Project Error:", error.message);
      return rejectWithValue(
        error.response?.data || { message: "Failed to update project" }
      );
    }
  }
);

export const fetchAdminProjectDetail = createAsyncThunk(
  "auth/fetchAdminProjectDetail",
  async (projectId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/projecttechnologies/${projectId}`);
      console.log("Fetch Admin Project Detail Success:", response.data);
      return response.data.data || response.data;
    } catch (error) {
      console.log("Fetch Admin Project Detail Error:", {
        message: error.message,
        stack: error.stack,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch project details" }
      );
    }
  }
);

export const fetchAcceptedProjects = createAsyncThunk(
  "auth/fetchAcceptedProjects",
  async (_, { rejectWithValue, getState }) => {
    try {
      const userId =
        getState().auth.user?.id || localStorage.getItem("user_id");
      if (!userId) {
        throw new Error("No user id found");
      }
      const response = await api.get(`/users/${userId}/accepted-projects`, {
        headers: {
          Accept: "application/json",
          "Accept-Language": "en",
        },
      });
      console.log("Fetch Accepted Projects Success:", response.data);
      return (
        response.data.data?.accepted_projects ||
        response.data.accepted_projects ||
        []
      );
    } catch (error) {
      console.log("Fetch Accepted Projects Error:", {
        message: error.message,
        stack: error.stack,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch accepted projects" }
      );
    }
  }
);

export const fetchSelectProjects = createAsyncThunk(
  "auth/fetchSelectProjects",
  async (_, { rejectWithValue, getState }) => {
    try {
      const userId =
        getState().auth.user?.id || localStorage.getItem("user_id");
      if (!userId) {
        throw new Error("No user id found");
      }
      const response = await api.get(`/users/${userId}/projects`, {
        headers: {
          Accept: "application/json",
          "Accept-Language": "en",
        },
      });
      console.log("Fetch Select Projects Success:", response.data);
      return response.data.data || response.data || [];
    } catch (error) {
      console.log("Fetch Select Projects Error:", {
        message: error.message,
        stack: error.stack,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch select projects" }
      );
    }
  }
);

export const fetchProjectReviews = createAsyncThunk(
  "auth/fetchProjectReviews",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/admin/pending-project-reviews", {
        headers: {
          Accept: "application/json",
          "Accept-Language": "en",
        },
      });
      console.log("Fetch Project Reviews Success:", response.data);
      return Array.isArray(response.data)
        ? response.data
        : response.data.data || [];
    } catch (error) {
      console.log("Fetch Project Reviews Error:", {
        message: error.message,
        stack: error.stack,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch project reviews" }
      );
    }
  }
);

export const fetchBadgeById = createAsyncThunk(
  "auth/fetchBadgeById",
  async (badgeId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/badges/${badgeId}`, {
        headers: {
          Accept: "application/json",
          "Accept-Language": "en",
        },
      });
      console.log("Fetch BadgeById Success:", response.data);
      return response.data.data || response.data;
    } catch (error) {
      console.log("Fetch BadgeById Error:", {
        message: error.message,
        stack: error.stack,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch badge details" }
      );
    }
  }
);

export const updateBadge = createAsyncThunk(
  "auth/updateBadge",
  async ({ id, badgeData }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("Title", badgeData.Title);
      if (badgeData.Icon) {
        formData.append("Icon", badgeData.Icon);
      }
      formData.append("Criteria", badgeData.Criteria);
      formData.append(
        "title_translations[en]",
        badgeData.title_translations?.en || ""
      );
      formData.append(
        "title_translations[ar]",
        badgeData.title_translations?.ar || ""
      );
      formData.append(
        "criteria_translations[en]",
        badgeData.criteria_translations?.en || ""
      );
      formData.append(
        "criteria_translations[ar]",
        badgeData.criteria_translations?.ar || ""
      );
      const response = await api.post(`/badges/${id}`, formData, {
        headers: {
          Accept: "application/json",
          "Content-Type": "multipart/form-data",
        },
      });
      console.log("Badge updated successfully:", response.data);
      return response.data;
    } catch (error) {
      console.log("Update Badge Error:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to update badge" }
      );
    }
  }
);

/* --- Platforms / Frameworks / Languages --- */
export const fetchPlatforms = createAsyncThunk(
  "auth/fetchPlatforms",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/platforms");
      console.log("Fetch Platforms Success:", response.data);
      return Array.isArray(response.data)
        ? response.data
        : response.data.data || [];
    } catch (error) {
      console.log("Fetch Platforms Error:", {
        message: error.message,
        stack: error.stack,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch platforms" }
      );
    }
  }
);

export const fetchFrameworks = createAsyncThunk(
  "auth/fetchFrameworks",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/frameworks");
      console.log("Fetch Frameworks Success:", response.data);
      return Array.isArray(response.data)
        ? response.data
        : response.data.data || [];
    } catch (error) {
      console.log("Fetch Frameworks Error:", {
        message: error.message,
        stack: error.stack,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch frameworks" }
      );
    }
  }
);

export const fetchFramworkById = createAsyncThunk(
  "auth/fetchFrameworkById",
  async (frameworkId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/frameworks/${frameworkId}`, {
        headers: {
          Accept: "application/json",
          "Accept-Language": "en",
        },
      });
      console.log("Fetch FrameworkById Success:", response.data);
      return response.data.data || response.data;
    } catch (error) {
      console.log("Fetch FrameworkById Error:", {
        message: error.message,
        stack: error.stack,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch framework details" }
      );
    }
  }
);

export const addFramework = createAsyncThunk(
  "auth/addFramework",
  async (frameworkData, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("title", frameworkData.title);
      formData.append("Icon", frameworkData.Icon);
      formData.append(
        "title_translations[en]",
        frameworkData.title_translations.en
      );
      formData.append(
        "title_translations[ar]",
        frameworkData.title_translations.ar
      );
      const response = await api.post("/frameworks", formData, {
        headers: {
          Accept: "application/json",
          "Content-Type": "multipart/form-data",
        },
      });
      console.log("Framework added successfully:", response.data);
      return response.data;
    } catch (error) {
      console.log("Add Framework Error:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to add framework" }
      );
    }
  }
);

export const updateFramework = createAsyncThunk(
  "auth/updateFramework",
  async ({ id, frameworkData }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("title", frameworkData.title);
      if (frameworkData.Icon) {
        formData.append("Icon", frameworkData.Icon);
      }
      formData.append(
        "title_translations[en]",
        frameworkData.title_translations.en
      );
      formData.append(
        "title_translations[ar]",
        frameworkData.title_translations.ar
      );
      const response = await api.post(`/frameworks/${id}`, formData, {
        headers: {
          Accept: "application/json",
          "Content-Type": "multipart/form-data",
        },
      });
      console.log("Framework updated successfully:", response.data);
      return response.data;
    } catch (error) {
      console.log("Update Framework Error:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to update framework" }
      );
    }
  }
);

export const fetchFrameworksByAdmin = createAsyncThunk(
  "auth/fetchFrameworksByAdmin",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/frameworks", {
        headers: {
          Accept: "application/json",
          "Accept-Language": "en",
        },
      });
      console.log("Fetch frameworks Success:", response.data);
      return Array.isArray(response.data)
        ? response.data
        : response.data.data || [];
    } catch (error) {
      console.log("Fetch frameworks Error:", {
        message: error.message,
        stack: error.stack,
      });
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch frameworks" }
      );
    }
  }
);

export const fetchProgrammingLanguages = createAsyncThunk(
  "auth/fetchProgrammingLanguages",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/programmings");
      console.log("Fetch Programming Languages Success:", response.data);
      return Array.isArray(response.data)
        ? response.data
        : response.data.data || [];
    } catch (error) {
      console.log("Fetch Programming Languages Error:", {
        message: error.message,
        stack: error.stack,
      });
      return rejectWithValue(
        error.response?.data || {
          message: "Failed to fetch programming languages",
        }
      );
    }
  }
);

export const sendProjectLink = createAsyncThunk(
  "auth/sendProjectLink",
  async ({ project_id, submitted_file }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        throw new Error("No authentication token found");
      }
      if (isNaN(project_id)) {
        throw new Error("Invalid project ID");
      }
      if (!submitted_file || !submitted_file.startsWith("http")) {
        throw new Error(
          "Invalid file URL: Must be a valid URL starting with http"
        );
      }
      const response = await api.post(
        "/user/projects/submit",
        {
          project_id,
          submitted_file,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log("Send Project Link Response:", {
        status: response.status,
        contentType: response.headers["content-type"],
        url: response.config.url,
        data: response.data,
      });
      if (response.status !== 200 && response.status !== 201) {
        throw new Error("Failed to submit project link");
      }
      console.log("Send Project Link Success:", response.data);
      return response.data;
    } catch (error) {
      console.log("Send Project Link Error:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.errors?.project_id?.[0] ||
        error.response?.data?.errors?.submitted_file?.[0] ||
        error.message ||
        "Failed to submit project link";
      return rejectWithValue({ message: errorMessage });
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    userData: null,
    profileData: null,
    allUsers: [],
    token: localStorage.getItem("auth_token") || null,
    badges: [],
    problem: [],
    problemDetail: null,
    projectDetail: null,
    projects: [],
    acceptedProjects: [],
    selectProjects: [],
    selectedBadge: null,
    selectedFramework: null,
    platforms: [],
    frameworks: [],
    languages: [],
    pendingProjectReviews: [],
    notifications: [],
    notificationCount: 0,
    reviewStatus: null, // Store review submission status
    isLoading: false,
    error: null,
    successMessage: null
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSuccessMessage: (state) => {
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
    //fetchShowCategory
    .addCase(fetchShowCategory.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchShowCategory.fulfilled, (state, action) => {
        state.isLoading = false;
        state.problemDetail = action.payload;
      })
      .addCase(fetchShowCategory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch project details";
      })
      //markNotificationAsRead
      .addCase(markNotificationAsRead.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(markNotificationAsRead.fulfilled, (state, action) => {
        state.isLoading = false;
        state.notifications = {
          ...state.notifications,
          data: {
            ...state.notifications.data,
            notifications: state.notifications.data.notifications.map((notif) =>
              notif.id === action.payload.notificationId
                ? { ...notif, Is_read: 1 }
                : notif
            ),
          },
        };
        state.notificationCount = state.notificationCount - 1;
        state.successMessage = "Notification marked as read!";
      })
      .addCase(markNotificationAsRead.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to mark notification as read";
      })
      // fetchTopRanking
      .addCase(fetchTopRanking.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTopRanking.fulfilled, (state, action) => {
        state.isLoading = false;
        state.topRanking = action.payload;
      })
      .addCase(fetchTopRanking.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch top ranking";
      })
      // addToAdmin
      .addCase(addToAdmin.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addToAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.allUsers = state.allUsers.map((user) =>
          user.id === action.payload.id
            ? { ...user, Is_Admin: true }
            : user
        );
        state.successMessage = "User promoted to admin successfully!";
      })
      .addCase(addToAdmin.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to make user admin";
      })
      // makeUser
      .addCase(makeUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(makeUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.allUsers = state.allUsers.map((user) =>
          user.id === action.payload.id
            ? { ...user, Is_Admin: false }
            : user
        );
        state.successMessage = "User demoted to regular user successfully!";
      })
      .addCase(makeUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to make user a regular user";
      })
      // fetchAllUsers
      .addCase(fetchAllUsers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.allUsers = action.payload;
      })
      .addCase(fetchAllUsers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch all users";
      })
      // fetchAllAdmin
      .addCase(fetchAllAdmin.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAllAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.allAdmins = action.payload;
      })
      .addCase(fetchAllAdmin.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch all users";
      })
      // fetchUserData
      .addCase(fetchUserData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userData = action.payload;
      })
      .addCase(fetchUserData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch user data";
      })
      // fetchProfileData
      .addCase(fetchProfileData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProfileData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profileData = action.payload;
      })
      .addCase(fetchProfileData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch profile data";
      })
      // updateProfileData
      .addCase(updateProfileData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateProfileData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profileData = action.payload;
        state.successMessage = "Profile updated successfully!";
      })
      .addCase(updateProfileData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to update profile data";
      })
      // loginUser
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.Is_Admin = action.payload.Is_Admin;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Login failed";
      })
      // registerUser
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Registration failed";
      })
      // logoutUser
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoading = false;
        state.user = null;
        state.userData = null;
        state.profileData = null;
        state.allUsers = [];
        state.token = null;
        state.badges = [];
        state.acceptedProjects = [];
        state.selectProjects = [];
        state.selectedBadge = null;
        state.selectedFramework = null;
        state.platforms = [];
        state.frameworks = [];
        state.languages = [];
        state.pendingProjectReviews = [];
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Logout failed";
      })
      // changePassword
      .addCase(changePassword.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(changePassword.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.successMessage = "Password changed successfully!";
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Password change failed";
      })
      // deleteAccount
      .addCase(deleteAccount.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteAccount.fulfilled, (state) => {
        state.isLoading = false;
        state.user = null;
        state.userData = null;
        state.profileData = null;
        state.allUsers = [];
        state.token = null;
        state.badges = [];
        state.acceptedProjects = [];
        state.selectProjects = [];
        state.selectedBadge = null;
        state.selectedFramework = null;
        state.platforms = [];
        state.frameworks = [];
        state.languages = [];
        state.pendingProjectReviews = [];
        state.successMessage = "Account deleted successfully!";
      })
      .addCase(deleteAccount.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Account deletion failed";
      })
      // fetchBadges
      .addCase(fetchBadges.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBadges.fulfilled, (state, action) => {
        state.isLoading = false;
        state.badges = action.payload;
      })
      .addCase(fetchBadges.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch badges";
      })
      // fetchFrameworksByAdmin
      .addCase(fetchFrameworksByAdmin.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchFrameworksByAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.frameworks = action.payload;
      })
      .addCase(fetchFrameworksByAdmin.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch frameworks";
      })
      // userBadges
      .addCase(userBadges.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(userBadges.fulfilled, (state, action) => {
        state.isLoading = false;
        state.badges = action.payload;
      })
      .addCase(userBadges.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch badges";
      })
      // fetchProblem
      .addCase(fetchProblem.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProblem.fulfilled, (state, action) => {
        state.isLoading = false;
        state.problem = action.payload;
      })
      .addCase(fetchProblem.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch Project";
      })
      // fetchProblemDetail
      .addCase(fetchProblemDetail.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProblemDetail.fulfilled, (state, action) => {
        state.isLoading = false;
        state.problemDetail = action.payload;
      })
      .addCase(fetchProblemDetail.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch problem details";
      })
      // fetchReviewProjectDetail
      .addCase(fetchReviewProjectDetail.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchReviewProjectDetail.fulfilled, (state, action) => {
        state.isLoading = false;
        state.reviewProjectDetail = action.payload;
      })
      .addCase(fetchReviewProjectDetail.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch problem details";
      })
      
      // fetchReview
      .addCase(fetchReview.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(fetchReview.fulfilled, (state, action) => {
        state.isLoading = false;
        state.reviewStatus = "submitted";
        state.successMessage = action.payload;
      })
      .addCase(fetchReview.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to submit review";
      })
      // addProject
      .addCase(addProject.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addProject.fulfilled, (state, action) => {
        state.isLoading = false;
        state.projects = [...state.projects, action.payload];
        state.successMessage = "Project added successfully!";
      })
      .addCase(addProject.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.errors || action.payload.message || "Failed to add project";
      })
      // fetchAdminProject
      .addCase(fetchAdminProject.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAdminProject.fulfilled, (state, action) => {
        state.isLoading = false;
        state.problem = action.payload;
      })
      .addCase(fetchAdminProject.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch Admin Project";
      })
      // updateProject
      .addCase(updateProject.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateProject.fulfilled, (state, action) => {
        state.isLoading = false;
        state.projects = state.projects.map((project) =>
          project.id === action.payload.id ? action.payload : project
        );
        state.successMessage = "Project updated successfully!";
      })
      .addCase(updateProject.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to update project";
      })
      // fetchAdminProjectDetail
      .addCase(fetchAdminProjectDetail.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAdminProjectDetail.fulfilled, (state, action) => {
        state.isLoading = false;
        state.problemDetail = action.payload;
        state.projectDetail = action.payload;
      })
      .addCase(fetchAdminProjectDetail.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch project details";
      })
      // fetchAcceptedProjects
      .addCase(fetchAcceptedProjects.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAcceptedProjects.fulfilled, (state, action) => {
        state.isLoading = false;
        state.acceptedProjects = action.payload;
      })
      .addCase(fetchAcceptedProjects.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch accepted projects";
      })
      // fetchSelectProjects
      .addCase(fetchSelectProjects.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchSelectProjects.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectProjects = action.payload;
      })
      .addCase(fetchSelectProjects.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch select projects";
      })
      // fetchProjectReviews
      .addCase(fetchProjectReviews.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProjectReviews.fulfilled, (state, action) => {
        state.isLoading = false;
        state.pendingProjectReviews = action.payload;
      })
      .addCase(fetchProjectReviews.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch project reviews";
      })
      // selectProject
      .addCase(selectProject.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(selectProject.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectProjects = [...state.selectProjects, action.payload];
        state.successMessage = "Project selected successfully!";
      })
      .addCase(selectProject.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to select project";
      })
      // addBadge
      .addCase(addBadge.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addBadge.fulfilled, (state, action) => {
        state.isLoading = false;
        state.badges = [...state.badges, action.payload];
        state.successMessage = "Badge added successfully!";
      })
      .addCase(addBadge.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.errors || action.payload.message || "Failed to add badge";
      })
      // fetchBadgeById
      .addCase(fetchBadgeById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBadgeById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedBadge = action.payload;
      })
      .addCase(fetchBadgeById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch badge details";
      })
      // updateBadge
      .addCase(updateBadge.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateBadge.fulfilled, (state, action) => {
        state.isLoading = false;
        state.badges = state.badges.map((badge) =>
          badge.id === action.payload.id ? action.payload : badge
        );
        state.selectedBadge = action.payload;
        state.successMessage = "Badge updated successfully!";
      })
      .addCase(updateBadge.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to update badge";
      })
      // fetchPlatforms
      .addCase(fetchPlatforms.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPlatforms.fulfilled, (state, action) => {
        state.isLoading = false;
        state.platforms = action.payload;
      })
      .addCase(fetchPlatforms.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch platforms";
      })
      // fetchFrameworks
      .addCase(fetchFrameworks.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchFrameworks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.frameworks = action.payload;
      })
      .addCase(fetchFrameworks.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch frameworks";
      })
      // fetchFramworkById
      .addCase(fetchFramworkById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchFramworkById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedFramework = action.payload;
      })
      .addCase(fetchFramworkById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch framework details";
      })
      // addFramework
      .addCase(addFramework.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addFramework.fulfilled, (state, action) => {
        state.isLoading = false;
        state.frameworks = [...state.frameworks, action.payload];
        state.successMessage = "Framework added successfully!";
      })
      .addCase(addFramework.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.errors || action.payload.message || "Failed to add framework";
      })
      // updateFramework
      .addCase(updateFramework.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateFramework.fulfilled, (state, action) => {
        state.isLoading = false;
        state.frameworks = state.frameworks.map((framework) =>
          framework.id === action.payload.id ? action.payload : framework
        );
        state.successMessage = "Framework updated successfully!";
      })
      .addCase(updateFramework.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.errors || action.payload.message || "Failed to update framework";
      })
      // fetchProgrammingLanguages
      .addCase(fetchProgrammingLanguages.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProgrammingLanguages.fulfilled, (state, action) => {
        state.isLoading = false;
        state.languages = action.payload;
      })
      .addCase(fetchProgrammingLanguages.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch programming languages";
      })
      // sendProjectLink
      .addCase(sendProjectLink.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(sendProjectLink.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectProjects = [...state.selectProjects, action.payload];
        state.successMessage = "Project link submitted successfully!";
      })
      .addCase(sendProjectLink.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to submit project link";
      })
      // fetchNotifications
      .addCase(fetchNotifications.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.isLoading = false;
        state.notifications = action.payload;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch notifications";
      })
      // fetchNumberOfNotifications
      .addCase(fetchNumberOfNotifications.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchNumberOfNotifications.fulfilled, (state, action) => {
        state.isLoading = false;
        state.notificationCount = action.payload;
      })
      .addCase(fetchNumberOfNotifications.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload.message || "Failed to fetch number of notifications";
      });
  },
});

export const { clearError, clearSuccessMessage } = authSlice.actions;
export default authSlice.reducer;