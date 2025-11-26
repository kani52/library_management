import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AllDataContext = createContext();

export const AllDataProvider = ({ children }) => {
  // const [userAccData,setUserAccData]=useState(null);
  const [bookData, setBooks] = useState([]);
  const [loginData, setLoginData] = useState(null);
  const [reservedBooks, setReservedBooks] = useState(() => {
    return JSON.parse(localStorage.getItem("reservedBooks")) || [];
  });

  // Retrieve user data from localStorage on page load
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setLoginData(JSON.parse(storedUser));
    }
  }, []);

  // Function to save user data in context and localStorage
  const saveLoginData = (user) => {
    setLoginData(user);
    localStorage.setItem("user", JSON.stringify(user)); // Save to localStorage
  };

  const saveReserved = (book) => {
    const isDuplicate = reservedBooks.some(
      (b) => b.Bookname === book.Bookname && b.ReserveDate === book.ReserveDate
    );

    if (!isDuplicate) {
      const updatedBooks = [...reservedBooks, book];
      setReservedBooks(updatedBooks);
      localStorage.setItem("reservedBooks", JSON.stringify(updatedBooks));
    }
  };

  useEffect(() => {
    localStorage.setItem("reservedBooks", JSON.stringify(reservedBooks));
  }, [reservedBooks]);

  const URL = "http://localhost:9000/books/getbook";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(URL);
        console.log(res.data.message);
        setBooks(res.data.message);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []); // Runs only once when the component mounts

  return (
    <AllDataContext.Provider
      value={{
        bookData,
        loginData,
        saveLoginData,
        reservedBooks,
        saveReserved,
      }}
    >
      {children}
    </AllDataContext.Provider>
  );
};
