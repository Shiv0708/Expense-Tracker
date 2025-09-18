import { useEffect, useState } from "react";
import API from "../api"; // adjust path if api.js is elsewhere

function CategoryDropdown({ value, onChange, error, isDarkMode }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    API.get("/categories")
      .then(res => setCategories(res.data))
      .catch(err => console.error("Error fetching categories:", err));
  }, []);

  return (
    <div>
      <select
        id="category"
        name="category"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors duration-300 hover:shadow-lg ${
          error
            ? "border-red-500"
            : isDarkMode
            ? "border-gray-600 bg-gray-700 text-white"
            : "border-gray-300 bg-white text-gray-900"
        }`}
      >
        <option value="">Select Category</option>
        {categories.map((c, i) => (
          <option key={i} value={c}>
            {c}
          </option>
        ))}
      </select>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}

export default CategoryDropdown;
