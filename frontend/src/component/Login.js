import axios from "axios";
import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AllDataContext } from "../context/AllDataContext";
import "../App.css"
const Login = () => {
  const [logData, setLogData] = useState({
    Email: "",
    Password: "",
  });
  const { saveLoginData } = useContext(AllDataContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setLogData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
  };

  const URL = "http://localhost:9000/login/verfiy";
  const data = {
    Email: logData.Email,
    Password: logData.Password,
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post(URL, data)
      .then((response) => {
        console.log(response.data);

        if (response.status === 200) {
          saveLoginData(response.data.user); // Save user details in context
          navigate("/home"); // Redirect on success
        } else {
          alert(response.data.message);
        }
      })
      .catch((error) => {
        console.log(error);
        alert(error.response?.data?.message || "Something went wrong");
      });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 Login">
      <h1 className="text-3xl font-extrabold text-center mb-4">
        Sri Shanmuga College Of Engineering and Technology
      </h1>
      <h2 className="text-xl font-semibold text-center mb-2">
        Library Management
      </h2>
      <h3 className="text-2xl font-bold text-center mb-6">Login</h3>
      <form className="border border-gray-300 p-6 px-8 rounded-lg w-full max-w-md bg-white shadow-lg">
        <label className="block text-lg font-medium mb-2">Email:</label>
        <input
          type="email"
          name="Email"
          onChange={handleChange}
          placeholder="Enter your email"
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <label className="block text-lg font-medium mb-2">Password:</label>
        <input
          type="password"
          name="Password"
          onChange={handleChange}
          placeholder="Enter your password"
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={handleSubmit}
          className="w-full py-2 bg-blue-500 text-white rounded-lg text-lg font-bold mb-4 hover:bg-blue-600 transition duration-300"
        >
          Login
        </button>

        <p className="text-lg font-semibold text-center">
          Don't have an account?{" "}
          <Link to="/Regiter" className="text-blue-600">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
