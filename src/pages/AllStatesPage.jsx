import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import states from "./states.json";

const AllStatesPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [stateData, setStateData] = useState({});

  useEffect(() => {
    const stored = localStorage.getItem("allStateData");
    if (stored) {
      setStateData(JSON.parse(stored));
    }
  }, []);

  const handleStateClick = (state) => {
    navigate(`state-schemes/${encodeURIComponent(state)}`);
  };

  return (
    <div className="bg-blue-950 text-white min-h-screen py-12 px-6">
      <h2 className="text-3xl font-bold text-center mb-10">{t("All States")}</h2>

      {Object.keys(stateData).length === 0 ? (
        <p className="text-center text-gray-400">{t("No state data available")}</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {Object.entries(stateData).map(([state, counts]) => (
            <div
              key={state}
              onClick={() => handleStateClick(state)}
              className="bg-blue-900 p-6 rounded-lg shadow hover:scale-105 transition-transform cursor-pointer"
            >
              <h4 className="text-lg font-semibold mb-2">{state}</h4>
              <p className="text-green-400">{counts.stateCount} State</p>
              <p className="text-green-400">{counts.centralCount} Central</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllStatesPage;
