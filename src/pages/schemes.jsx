// src/Schemes.js
import React, { useState, useEffect } from 'react';

const Schemes = () => {
  const [schemes, setSchemes] = useState([]); // All schemes
  const [filteredSchemes, setFilteredSchemes] = useState([]); // Schemes after filter
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('All'); // Current filter

  useEffect(() => {
    // Replace the URL with your mock API or actual API
    fetch('http://localhost:3001/schemes')
      .then((response) => {
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
      })
      .then((data) => {
        setSchemes(data);
        setFilteredSchemes(data); // Initially show all
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Function to handle filter change
  const handleFilterChange = (category) => {
    setCategoryFilter(category);
    if (category === 'All') {
      setFilteredSchemes(schemes);
    } else {
      const filtered = schemes.filter((scheme) => scheme.category === category);
      setFilteredSchemes(filtered);
    }
  };

  if (loading) return <div>Loading schemes...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Schemes List</h2>
      
      {/* Filter Buttons */}
      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => handleFilterChange('All')}>All</button>
        <button onClick={() => handleFilterChange('Central')}>Central</button>
        <button onClick={() => handleFilterChange('State')}>State</button>
      </div>

      {/* Display filtered schemes */}
      {filteredSchemes.length > 0 ? (
        <ul>
          {filteredSchemes.map((scheme) => (
            <li key={scheme.id}>
              <strong>{scheme.title}</strong> - Category: {scheme.category} | State: {scheme.state} | Benefits: {scheme.benefits}
            </li>
          ))}
        </ul>
      ) : (
        <p>No schemes found for this category.</p>
      )}
    </div>
  );
};

export default Schemes;