import { useState } from 'react';


const SchemeFilterForm = ({ onFilter }) => {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [benefits, setBenefits] = useState('');
  const [age, setAge] = useState('');
  const [category, setCategory] = useState('All');

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter({ name, location, benefits, age, category });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 p-4 bg-white rounded-lg shadow-md flex flex-col md:flex-row gap-4 items-center">
      {/* Scheme Name */}
      <input
        type="text"
        placeholder="Scheme Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="p-2 rounded border border-gray-300 text-black bg-white"
      />

      {/* Location */}
      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="p-2 rounded border border-gray-300 text-black bg-white"
      />

      {/* Benefits */}
      <input
        type="text"
        placeholder="Benefits"
        value={benefits}
        onChange={(e) => setBenefits(e.target.value)}
        className="p-2 rounded border border-gray-300 text-black bg-white"
      />

      {/* Age */}
      <input
        type="text"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        className="p-2 rounded border border-gray-300 text-black bg-white"
      />

      {/* Category Filter */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="p-2 rounded border border-gray-300 text-black bg-white"
      >
        <option value="All">All</option>
        <option value="Central">Central</option>
        <option value="State">State</option>
      </select>

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Filter
      </button>
    </form>
  );
};

export default SchemeFilterForm;