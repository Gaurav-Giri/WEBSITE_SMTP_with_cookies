// import axios from 'axios';

// // const API_BASE_URL = 'https://ppjqq76x-5000.inc1.devtunnels.ms/api';
// const API_BASE_URL = 'http://localhost:5000/api';
// export const sendOTP = async (data) => {
//   try {
//     const response = await axios.post(`${API_BASE_URL}/send-otp`, data);
//     return response.data;
//   } catch (error) {
//     return {
//       success: false,
//       message: error.response?.data?.message || 'Failed to send OTP',
//     };
//   }
// };

// export const verifyOTP = async (data) => {
//   try {
//     const response = await axios.post(`${API_BASE_URL}/verify-otp`, data);
//     return response.data;
//   } catch (error) {
//     return {
//       success: false,
//       message: error.response?.data?.message || 'Failed to verify OTP',
//     };
//   }
// };

// export const updateUserDetails = async (data) => {
//   try {
//     const res = await axios.post(`${API_BASE_URL}/update-details`, data);
//     return res.data;
//   } catch (error) {
//     return {
//       success: false,
//       message: error.response?.data?.message || 'Failed to update details',
//     };
//   }
// };





// const API = axios.create({
//   baseURL: "http://localhost:5000/api" ,"http://10.57.47.153:5000/api", // change if backend hosted elsewhere
//   withCredentials: true,
// });
// const backendHost = window.location.hostname === "localhost"
//   ? "http://localhost:5000"             // when running locally
//   : `http://${window.location.hostname}:5000` // when accessed via network IP



import axios from "axios";

let backendHost;

if (window.location.hostname === "localhost") {
  backendHost = "http://localhost:5000";
} else if (window.location.hostname.endsWith("devtunnels.ms")) {
  backendHost = "https://ppjqq76x-5000.inc1.devtunnels.ms";
} else {
  backendHost = `http://${window.location.hostname}:5000`;
}


const API = axios.create({
  baseURL: `${backendHost}/api`,
  withCredentials: true
});
// Send OTP
export const sendOTP = async (email) => {
  const res = await API.post("/send-otp", { email });
  return res.data;
};

// Verify OTP
export const verifyOTP = async (email, otp) => {
  const res = await API.post("/verify-otp", { email, otp });
  return res.data;
};

// Update user details (name + phone)
export const updateUserDetails = async ({ email, name, phone }) => {
  const res = await API.post("/update-details", { email, name, phone });
  return res.data;
};

export default API;
