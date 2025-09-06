import schemes from "../data/schemes.json";

const CentralSchemes = () => {
  const filteredSchemes = schemes.filter(
    s => s.state.toLowerCase() === "central"
  );

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Central Schemes</h1>
      {filteredSchemes.length > 0 ? (
        <ul className="space-y-4">
          {filteredSchemes.map(scheme => (
            <li key={scheme.name} className="border p-4 rounded shadow">
              <h2 className="text-lg font-semibold">{scheme.name}</h2>
              <p>{scheme.description}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>No central schemes found.</p>
      )}
    </div>
  );
};

export default CentralSchemes;
