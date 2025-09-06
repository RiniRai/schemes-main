import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import SchemeFilterForm from "./SchemeFilterForm";

const StateSchemes = () => {
  const { stateName } = useParams();
  const navigate = useNavigate();
  const [schemes, setSchemes] = useState([]);
  const [filteredSchemes, setFilteredSchemes] = useState([]);

  // ✅ Fetch schemes from backend (MongoDB)
  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/schemes"); // your backend route
        const data = await res.json();
        setSchemes(data);
      } catch (err) {
        console.error("Error fetching schemes:", err);
      }
    };
    fetchSchemes();
  }, []);

  // ✅ Filter based on stateName param
  useEffect(() => {
    if (schemes.length > 0) {
      const filtered = schemes.filter(
        (s) => s.state.toLowerCase() === stateName.toLowerCase() || s.state.toLowerCase() === "all"
      );
      setFilteredSchemes(filtered);
    }
  }, [schemes, stateName]);

  // ✅ Handle filter form
  const handleFilter = (filterData) => {
    const { name, location, benefits, age, category } = filterData;

    const filtered = schemes.filter((scheme) => {
      if (name && !scheme.title.toLowerCase().includes(name.toLowerCase())) return false;
      if (location && scheme.location && !scheme.location.toLowerCase().includes(location.toLowerCase())) return false;
      if (benefits && scheme.benefits && !scheme.benefits.toLowerCase().includes(benefits.toLowerCase())) return false;
      if (age && scheme.age && scheme.age !== age) return false;
      if (category && category !== "All" && scheme.category !== category) return false;
      if (scheme.state.toLowerCase() !== stateName.toLowerCase() && scheme.state.toLowerCase() !== "all") return false;
      return true;
    });

    setFilteredSchemes(filtered);
  };

  return (
    <div className="p-6 bg-blue-950 text-white min-h-screen">
      <h2 className="text-3xl mb-4">Schemes for {stateName}</h2>

      {/* Filter form */}
      <SchemeFilterForm onFilter={handleFilter} />

      {filteredSchemes.length === 0 ? (
        <p>No schemes match the filters.</p>
      ) : (
        <ul>
          {filteredSchemes.map((scheme) => (
            <li
              key={scheme._id} // ✅ MongoDB gives `_id`, not `id`
              className="mb-2 p-4 bg-blue-800 rounded-lg shadow hover:scale-105 transition"
            >
              {scheme.title}
            </li>
          ))}
        </ul>
      )}

      <button
        onClick={() => navigate(-1)}
        className="mt-4 bg-green-500 px-4 py-2 rounded"
      >
        Go Back
      </button>
    </div>
  );
};

export default StateSchemes;
