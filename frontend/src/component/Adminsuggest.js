import React, { useState, useEffect } from "react";
import axios from "axios";
import Adminnav from "./Adminnav";

const Adminsuggest = () => {
  const [suggestions, setSuggestions] = useState([]);

  const URL = "http://localhost:9000/suggest/all";
  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const response = await axios.get(URL);
        setSuggestions(response.data);
      } catch (error) {
        console.error("Error fetching suggestions:", error);
      }
    };

    fetchSuggestions();
  }, []);

  return (
    <div className="p-6">
      <Adminnav />
      <h1 className="text-3xl font-semibold mb-4">Suggestions</h1>
      {suggestions.length === 0 ? (
        <p className="text-xl text-gray-500">No suggestions found</p>
      ) : (
        <table className="min-w-full table-auto border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border-b px-4 py-2 text-left">#</th>
              <th className="border-b px-4 py-2 text-left">Name</th>
              <th className="border-b px-4 py-2 text-left">Email</th>
              <th className="border-b px-4 py-2 text-left">Suggestion</th>
              <th className="border-b px-4 py-2 text-left">Date</th>
            </tr>
          </thead>
          <tbody>
            {suggestions.map((suggestion, index) => (
              <tr key={suggestion._id} className="hover:bg-gray-50">
                <td className="border-b px-4 py-2">{index + 1}</td>
                <td className="border-b px-4 py-2">{suggestion.name}</td>
                <td className="border-b px-4 py-2">{suggestion.email}</td>
                <td className="border-b px-4 py-2">{suggestion.message}</td>
                <td className="border-b px-4 py-2">
                  {new Date(suggestion.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Adminsuggest;
