import React, { useEffect, useState } from "react";
import Adminnav from "./Adminnav";
import axios from "axios";

const Admin = () => {
  const [books, setBooks] = useState([]);
  const [editBook, setEditBook] = useState(null); // Track selected book
  const [formData, setFormData] = useState({
    Bookid: "",
    Department: "",
    Bookname: "",
    Discription: "",
    Availability: "",
  });

  const URL = "http://localhost:9000/books/getbook";

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get(URL);
      setBooks(res.data.message);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleEdit = (book) => {
    setEditBook(book._id);
    setFormData({
      Bookid: book.Bookid,
      Department: book.Department,
      Bookname: book.Bookname,
      Discription: book.Discription,
      Availability: book.Availability,
    });
  };

  const handleUpdate = async () => {
    try {
      const res = await axios.put(
        `http://localhost:9000/books/updatebook/${editBook}`,
        formData
      );
      if (res.status === 200) {
        alert("Book Updated Successfully");
        setEditBook(null);
        fetchData(); // Refresh book list
      }
    } catch (error) {
      console.error("Error updating book:", error);
    }
  };

  const handleDelete = async (_id) => {
    if (!_id) return;
    try {
      const res = await axios.delete(
        `http://localhost:9000/books/deletebook/${_id}`
      );
      if (res.status === 200) {
        alert("Book Deleted Successfully");
        setBooks(books.filter((book) => book._id !== _id));
      }
    } catch (error) {
      console.error("Error deleting book:", error);
    }
  };

  return (
    <div className="p-6">
      <Adminnav />
      <h1 className="text-3xl font-semibold text-center mb-6">Added Books</h1>
      <table className="min-w-full table-auto border-collapse border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border-b px-4 py-2">Book ID</th>
            <th className="border-b px-4 py-2">Department</th>
            <th className="border-b px-4 py-2">Book Name</th>
            <th className="border-b px-4 py-2">Description</th>
            <th className="border-b px-4 py-2">Availability</th>
            <th className="border-b px-4 py-2">Edit</th>
            <th className="border-b px-4 py-2">Delete</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book, index) => (
            <tr key={index} className="border-b border-gray-200">
              <td className="px-4 py-2">{book.Bookid}</td>
              <td className="px-4 py-2">{book.Department}</td>
              <td className="px-4 py-2">{book.Bookname}</td>
              <td className="px-4 py-2">{book.Discription}</td>
              <td className="px-4 py-2">{book.Availability}</td>
              <td className="px-4 py-2">
                <button
                  className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
                  onClick={() => handleEdit(book)}
                >
                  Edit
                </button>
              </td>
              <td className="px-4 py-2">
                <button
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  onClick={() => handleDelete(book._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Edit Modal */}
      {editBook && (
        <div className="fixed top-1/4 left-1/4 bg-white p-6 rounded-lg shadow-lg w-96">
          <h2 className="text-2xl font-semibold mb-4">Edit Book</h2>
          <label className="block mb-2">Book ID: </label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded mb-4"
            value={formData.Bookid}
            onChange={(e) =>
              setFormData({ ...formData, Bookid: e.target.value })
            }
          />
          <label className="block mb-2">Department: </label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded mb-4"
            value={formData.Department}
            onChange={(e) =>
              setFormData({ ...formData, Department: e.target.value })
            }
          />
          <label className="block mb-2">Book Name: </label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded mb-4"
            value={formData.Bookname}
            onChange={(e) =>
              setFormData({ ...formData, Bookname: e.target.value })
            }
          />
          <label className="block mb-2">Description: </label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded mb-4"
            value={formData.Discription}
            onChange={(e) =>
              setFormData({ ...formData, Discription: e.target.value })
            }
          />
          <label className="block mb-2">Availability: </label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded mb-4"
            value={formData.Availability}
            onChange={(e) =>
              setFormData({ ...formData, Availability: e.target.value })
            }
          />
          <div className="flex justify-between">
            <button
              className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600"
              onClick={handleUpdate}
            >
              Update
            </button>
            <button
              className="bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600"
              onClick={() => setEditBook(null)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
