import schemes from "../data/schemes.json";

const StatesDetails = () => {
  // Extract all states and remove duplicates
  const states = [...new Set(schemes.map(s => s.state))]
    .filter(state => state.toLowerCase() !== "central"); // exclude central from here

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">States</h1>
      <ul className="space-y-2">
        {states.map(state => (
          <li key={state}>
            <a
              href={`/state-schemes/${state}`}
              className="text-blue-600 hover:underline"
            >
              {state}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StatesDetails;
