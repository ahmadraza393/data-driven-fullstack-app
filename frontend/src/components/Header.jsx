import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";

const Header = () => {
  const navigate = useNavigate();
  const { darkMode, setDarkMode } = useContext(ThemeContext);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="bg-blue-600 dark:bg-gray-800 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Data-Driven App</h1>
      <div className="flex items-center gap-4">
        <Link to="/" className="hover:underline">Home</Link>
        <button onClick={() => setDarkMode(!darkMode)}
          className="bg-gray-300 dark:bg-gray-700 text-black dark:text-white p-1 rounded">
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
        <button onClick={logout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
      </div>
    </header>
  );
};

export default Header;
