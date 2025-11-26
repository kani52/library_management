import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar";

const Article = () => {
  const [articles, setArticles] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newArticle, setNewArticle] = useState({ title: "", content: "" });

  const URL1 = "http://localhost:9000/article/postarticle";
  const URL2 = "http://localhost:9000/article/getarticle";

  useEffect(() => {
    axios
      .get(URL2)
      .then((response) => {
        if (response.data && Array.isArray(response.data.message)) {
          setArticles(response.data.message); // ✅ Extract the array correctly
        } else {
          console.error("Expected an array but got:", response.data);
          setArticles([]); // Prevent errors if API response is incorrect
        }
      })
      .catch((error) => {
        console.error("Error fetching articles:", error);
        setArticles([]); // Handle errors gracefully
      });
  }, []);

  const handleChange = (e) => {
    setNewArticle({ ...newArticle, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newArticle.title || !newArticle.content) return;

    const response = await axios.post(URL1, newArticle);
    setArticles([response.data, ...articles]); // Add new article to top
    setShowForm(false);
    setNewArticle({ title: "", content: "" });
  };

  return (
    <div className="container mx-auto p-6">
      <Navbar />

      <button
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? "Close Form" : "Add Article"}
      </button>

      {showForm && (
        <form
          className="mt-6 bg-white p-6 rounded shadow-md"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="title"
            placeholder="Article Title"
            value={newArticle.title}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded mb-4"
            required
          />
          <textarea
            name="content"
            placeholder="Article Content"
            value={newArticle.content}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded mb-4"
            required
          />
          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
          >
            Submit
          </button>
        </form>
      )}

      <h2 className="text-2xl font-semibold mt-6">Articles</h2>
      {articles.length === 0 ? (
        <p className="text-xl text-gray-500 mt-4">No articles available</p>
      ) : (
        articles.map((article) => (
          <div
            key={article._id}
            className="bg-white p-6 rounded shadow-md mt-4 hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold">{article.title}</h3>
            <p className="mt-2">{article.content}</p>
            <small className="text-gray-500 mt-4 block">
              {new Date(article.createdAt).toLocaleDateString()}
            </small>
          </div>
        ))
      )}
    </div>
  );
};

export default Article;
