import React, { useState } from "react";
import axios from "axios";
import Adminnav from "./Adminnav";

const AddBook = () => {
  const [bookData, setBookData] = useState({
    Bookid: "",
    Department: "",
    Bookname: "",
    Author: "",
    Discription: "",
    Availability: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookData({
      ...bookData,
      [name]: value,
    });
  };

  const URL = "http://localhost:9000/books/addbook";
  const data = {
    Bookid: bookData.Bookid,
    Department: bookData.Department,
    Bookname: bookData.Bookname,
    Author: bookData.Author,
    Discription: bookData.Discription,
    Availability: bookData.Availability,
  };

  const handleBookData = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(URL, data);
      if (res.status === 201) {
        alert("Book Added Successfully");
      } else if (res.status === 400) {
        alert("Book already exists");
      }
    } catch (error) {
      console.log(error);
      alert("Error adding book");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Adminnav />
      <div className="max-w-4xl mx-auto py-8 px-4">
        <h1 className="text-3xl font-semibold text-center text-blue-600 mb-8">
          Add Book
        </h1>

        <form
          onSubmit={handleBookData}
          className="bg-white shadow-lg rounded-lg p-6 space-y-6"
        >
          <div>
            <label className="block text-lg font-medium text-gray-700">
              Book ID
            </label>
            <input
              type="text"
              name="Bookid"
              placeholder="Enter Book ID"
              required
              onChange={handleChange}
              className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-lg font-medium text-gray-700">
              Department
            </label>
            <input
              type="text"
              name="Department"
              placeholder="Enter Department"
              required
              onChange={handleChange}
              className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-lg font-medium text-gray-700">
              Book Name
            </label>
            <input
              type="text"
              name="Bookname"
              placeholder="Enter Book Name"
              required
              onChange={handleChange}
              className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-lg font-medium text-gray-700">
              Author
            </label>
            <input
              type="text"
              name="Author"
              placeholder="Enter Author Name"
              required
              onChange={handleChange}
              className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-lg font-medium text-gray-700">
              Description
            </label>
            <input
              type="text"
              name="Discription"
              placeholder="Enter Description"
              required
              onChange={handleChange}
              className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-lg font-medium text-gray-700">
              Availability
            </label>
            <input
              type="text"
              name="Availability"
              placeholder="Enter Availability"
              required
              onChange={handleChange}
              className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Add Book
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBook;
