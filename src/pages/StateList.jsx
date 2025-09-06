import React from "react";
import { Link } from "react-router-dom";

export default function StateList() {
  const states = ["Delhi", "Uttar Pradesh", "Maharashtra", "Bihar"];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Select a State</h1>
      <ul className="space-y-2">
        {states.map((state) => (
          <li key={state}>
            <Link
              to={`/state/${state}`}
              className="text-blue-600 hover:underline"
            >
              {state}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
