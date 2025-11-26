import React from "react";
import Adminnav from "./Adminnav";
import axios from "axios";
import { useState, useEffect } from "react";

const Adminreserve = () => {
  const [reserveBooks, setReserveBooks] = useState([]);

  const URL = "http://localhost:9000/reserve/getreserve";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(URL);

        setReserveBooks(res.data.message);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  //   const handleDelete = async (_id) => {
  //     console.log("Deleting book with ID:", _id);  // Debugging
  //     if (!_id) {
  //         console.error("Invalid ID passed to delete function");
  //         return;
  //     }

  //     try {
  //         const res = await axios.delete(`http://localhost:9000/books/deletebook/${_id}`);
  //         console.log(res.data);
  //         if (res.status === 200) {
  //             alert("Book Deleted Successfully");
  //             setBooks(books.filter(book => book._id !== _id)); // Remove deleted book from UI
  //         }
  //     } catch (error) {
  //         console.error("Error deleting book:", error);
  //     }
  // };
  return (
    <div>
      <Adminnav />
      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="border border-gray-300">
            <th className="border border-gray-300 px-2 py-1 w-24">
              Student Name
            </th>
            <th className="border border-gray-300 px-2 py-1 w-48">
              Student ID
            </th>
            <th className="border border-gray-300 px-2 py-1 w-48">Book Name</th>
            <th className="border border-gray-300 px-2 py-1 w-48">Feedback</th>
            <th className="border border-gray-300 px-2 py-1 w-72">
              Reserved Date
            </th>
            <th className="border border-gray-300 px-2 py-1 w-36">
              Return Date
            </th>
            <th className="border border-gray-300 px-2 py-1 w-24">Delete</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {reserveBooks.map((reserve, index) => (
            <tr key={index} className="border border-gray-300">
              <td className="border border-gray-300 px-2 py-1 break-words">
                {reserve.Name}
              </td>
              <td className="border border-gray-300 px-2 py-1 break-words">
                {reserve.StudentID}
              </td>
              <td className="border border-gray-300 px-2 py-1 break-words">
                {reserve.Bookname}
              </td>
              <td className="border border-gray-300 px-2 py-1 break-words">
                {reserve.Feedback}
              </td>
              <td className="border border-gray-300 px-2 py-1 break-words">
                {reserve.ReserveDate}
              </td>
              <td className="border border-gray-300 px-2 py-1 break-words">
                {reserve.ReturnDate}
              </td>
              <td className="border border-gray-300 px-2 py-1">
                <button className="bg-red-500 text-white px-2 py-1 rounded">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Adminreserve;
