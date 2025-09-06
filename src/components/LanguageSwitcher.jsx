import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const handleChange = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <select
      onChange={handleChange}
      value={i18n.language}
      className="border border-gray-300 text-sm rounded px-3 py-2 text-gray-800"
    >
      <option value="en">English</option>
      <option value="hi">हिन्दी</option>
    
    </select>
  );
};

export default LanguageSwitcher;
