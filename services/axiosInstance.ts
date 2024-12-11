import axios from "axios";

// Create an Axios instance with default settings
const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000", // API base URL from environment variables
  timeout: 180000, // Timeout set to 3 minutes (180,000 ms)
  headers: {
    "Content-Type": "application/json", // Default content type
  },
});

// Request Interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    // Add an Authorization token if available
    const token = localStorage.getItem("token"); // Replace with your token storage method
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    // Add any additional custom logic for requests here
    console.log("Request Config:", config); // Debugging: Log outgoing requests
    return config;
  },
  (error) => {
    // Handle request errors
    console.error("Request Error:", error);
    return Promise.reject(error);
  }
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    // Successful response handling
    console.log("Response Data:", response.data); // Debugging: Log response data
    return response;
  },
  (error) => {
    // Handle error responses
    if (error.response) {
      // The server responded with a status outside the 2xx range
      console.error("Response Error Data:", error.response.data);
      console.error("Response Status:", error.response.status);
      console.error("Response Headers:", error.response.headers);
    } else if (error.request) {
      // The request was made but no response was received
      console.error("No Response Received:", error.request);
    } else {
      // Something happened during request setup
      console.error("Error Setting Up Request:", error.message);
    }

    // Optionally, handle specific status codes globally
    if (error.response?.status === 401) {
      // Example: Handle unauthorized access (401)
      console.warn("Unauthorized! Redirecting to login...");
      // Redirect user to login or refresh the token
      window.location.href = "/login"; // Adjust this path for your app
    }

    return Promise.reject(error); // Pass the error to the caller
  }
);

export default axiosInstance;
