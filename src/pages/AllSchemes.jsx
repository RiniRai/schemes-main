import { useEffect, useState } from "react";

const AllSchemesPage = () => {
  const [schemes, setSchemes] = useState([]);
  const [filteredSchemes, setFilteredSchemes] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/schemes")
      .then((res) => res.json())
      .then((data) => {
        setSchemes(data);
        setFilteredSchemes(data); // show all by default
      })
      .catch((err) => console.error("Error fetching schemes:", err));
  }, []);

  useEffect(() => {
    const selectedState = localStorage.getItem("selectedState");

    if (selectedState && selectedState !== "All") {
      setFilteredSchemes(schemes.filter((s) => s.state === selectedState));
    } else {
      setFilteredSchemes(schemes);
    }
  }, [schemes]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">All Schemes</h2>
      <ul className="space-y-4">
        {filteredSchemes.map((scheme) => (
          <li key={scheme._id} className="p-4 bg-gray-100 rounded-lg shadow">
            <h3 className="text-lg font-semibold">{scheme.name}</h3>
            <p className="text-gray-700">{scheme.description}</p>
            <span className="text-sm text-gray-500">State: {scheme.state}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AllSchemesPage;
