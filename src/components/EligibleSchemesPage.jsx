// components/EligibleSchemesPage.jsx
import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';



const EligibleSchemesPage = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const eligibleSchemes = location.state?.eligibleSchemes;

  useEffect(() => {
    if (!eligibleSchemes) {
      navigate('/form'); // 👈 if user directly opens this page
    }
  }, []);

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 mt-10 rounded shadow">
      <h1 className="text-2xl font-bold mb-4 text-green-800">{t("eligible_schemes")}</h1>
      {eligibleSchemes?.length > 0 ? (
        <ul className="list-disc pl-6 space-y-2">
          {eligibleSchemes.map((scheme, idx) => (
            <li key={idx} className="text-gray-700">
              {scheme.name}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-red-600">No eligible schemes found based on your input.</p>
      )}

      <button
        onClick={() => navigate('/')}
        className="mt-6 bg-blue-600 text-white px-4 py-2 rounded"
      >
        {t("go_back")}
      </button>
    </div>
  );
};

export default EligibleSchemesPage;
