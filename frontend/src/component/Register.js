import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AllDataContext } from "../context/AllDataContext";
import axios from "axios";

const Register = () => {
  const { saveUserAccData } = useContext(AllDataContext);
  const URL = "http://localhost:9000/users/addUser";
  const navigate = useNavigate();
  const [regData, setRegData] = useState({
    Name: "",
    Email: "",
    Password: "",
  });

  const handleChange = (e) => {
    setRegData((prevData) => {
      return {
        ...prevData,
        [e.target.name]: e.target.value,
      };
    });
  };

  const data = {
    Name: regData.Name,
    Email: regData.Email,
    Password: regData.Password,
  };

  const handleUserData = (e) => {
    e.preventDefault();
    saveUserAccData(regData);

    axios
      .post(URL, data)
      .then((response) => {
        const resp = response.data;
        console.log(resp);

        if (response.status === 201) {
          navigate("/home"); // Success message
        } else if (response.status === 400) {
          alert(resp.message);
          // Error message
        }
      })
      .catch((error) => {
        console.log(error);
        if (error.response && error.response.status === 400) {
          alert(error.response.data.message);
        } else {
          alert("Something went wrong. Please try again.");
        }
      });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-semibold text-center mb-4">
        Sri Shanmuga College Of Engineering and Technology
      </h1>
      <h2 className="text-xl font-semibold text-center mb-4">
        Library Management
      </h2>
      <h3 className="text-2xl font-bold mb-6">Register</h3>
      <form className="border border-gray-300 p-6 px-8 rounded-lg w-full max-w-md bg-white shadow-lg">
        <label className="block text-lg font-medium mb-2">Username:</label>
        <input
          type="text"
          name="Name"
          onChange={handleChange}
          placeholder="Enter your username"
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 outline-none focus:ring-2 focus:ring-blue-500"
        />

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
          onClick={handleUserData}
          className="w-full py-2 bg-blue-500 text-white rounded-lg text-lg font-bold mb-4 hover:bg-blue-600 transition duration-300"
        >
          Register
        </button>

        <p className="text-lg font-semibold text-center">
          If you don't have an account,{" "}
          <Link to={"/"} className="text-blue-600">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
