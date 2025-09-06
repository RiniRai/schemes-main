import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';



// Dummy scheme list
import allSchemes from "../data/schemes.json";


const EligibilityForm = () => {
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    yourself:'',
    belong:'',
    bpl: '',
    familyIncome: '',
    guardianIncome: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBPLSelect = (value) => {
    setFormData((prev) => ({ ...prev, bpl: value }));
  };

  const steps = ['yourself','area','belong','BPL', 'Family Income', 'Guardian Income'];

  const handleSubmit = (e) => {
    e.preventDefault();

    // Calculate eligibility
    const income = parseInt(formData.familyIncome || 0);
    const isBPL = formData.bpl === 'Yes';

    const eligibleSchemes = allSchemes.filter(
      (scheme) =>
        income <= scheme.maxIncome &&
        (!scheme.bplRequired || isBPL)
    );

    // Pass eligible schemes to results page
   navigate('/eligible-schemes', { state: { eligibleSchemes } });

  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <>
            <h2 className="text-lg font-semibold">
              <span className="text-red-500">*</span>{t("Tell us about yourself, you are a...")}
            </h2>
           <div className="flex space-x-4 mt-3">
  {["Female", "Male","Transgender"].map((key) => (
    <button
      type="button"
      key={key}
      onClick={() => setFormData({ ...formData, bpl: key })}
      className={`flex-1 py-2 rounded-md border ${
        formData.bpl === key
          ? "bg-green-600 text-white border-green-500"
          : "bg-transparent border-gray-500"
      }`}
    >
      {t(key)}
    </button>
  ))}
</div>

          </>
        );
        case 1:
        return (
          <>
            <h2 className="text-lg font-semibold">
              <span className="text-red-500">*</span>{t("Please select your area of residence")}
            </h2>
           <div className="flex space-x-4 mt-3">
  {["Rural", "Urban"].map((key) => (
    <button
      type="button"
      key={key}
      onClick={() => setFormData({ ...formData, bpl: key })}
      className={`flex-1 py-2 rounded-md border ${
        formData.bpl === key
          ? "bg-green-600 text-white border-green-500"
          : "bg-transparent border-gray-500"
      }`}
    >
      {t(key)}
    </button>
  ))}
</div>

          </>
        );
         case 2:
        return (
          <>
           <h2 className="text-lg font-semibold mt-6">
  <span className="text-red-500">*</span> {t("You belong to...")}
</h2>

<select
  value={formData.bpl}
  onChange={(e) => setFormData({ ...formData, bpl: e.target.value })}
  className=" bg-gray-900 text-white border-gray-500"
>
  <option value="">{t("selectOption")}</option>
  <option value="General">{t("general")}</option>
  <option value="Other backward class">{t("Other backward class(OBC)")}</option>
  <option value="scheduled class">{t("scheduled class(SC)")}</option>
  <option value="scheduled Tribe">{t("Scheduled Tribe(ST)")}</option>
 

</select>


          </>
        );
        
        

        
      
        
        case 3:
        return (
          <>
            <h2 className="text-lg font-semibold">
              <span className="text-red-500">*</span>{t("Do_you belong to BPL category?")}
            </h2>
           <div className="flex space-x-4 mt-3">
  {["yes", "no"].map((key) => (
    <button
      type="button"
      key={key}
      onClick={() => setFormData({ ...formData, bpl: key })}
      className={`flex-1 py-2 rounded-md border ${
        formData.bpl === key
          ? "bg-green-600 text-white border-green-500"
          : "bg-transparent border-gray-500"
      }`}
    >
      {t(key)}
    </button>
  ))}
</div>

          </>
        );
      case 4:
        return (
          <div>
            <label className="block mb-1 font-medium mt-3">
            {t("annual income of your family")}
            </label>
            <input
              type="number"
              name="familyIncome"
              value={formData.familyIncome}
              onChange={handleChange}
              className="w-full p-2 bg-gray-800 border border-gray-600 rounded-md text-white"
              required
            />
          </div>
        );
      case 5:
        return (
          <div>
            <label className="block mb-1 font-medium mt-3">
              {t("What is your parent / guardian's annual income?")}
            </label>
            <input
              type="number"
              name="guardianIncome"
              value={formData.guardianIncome}
              onChange={handleChange}
              className="w-full p-2 bg-gray-800 border border-gray-600 rounded-md text-white"
              required
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <form
  onSubmit={handleSubmit}
 className="max-w-md mx-auto bg-blue-950 text-white p-6 rounded-2xl shadow-lg space-y-6"

>

      {/* Step Indicator */}
      <div className="flex justify-between items-center mb-6">
        {steps.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrentStep(idx)}
            className={`w-6 h-6 flex items-center justify-center rounded-full border-2 text-xs font-bold ${
              currentStep === idx
                ? 'bg-green-500 border-green-500 text-white'
                : 'border-green-500 text-green-400'
            }`}
          >
            {idx + 1}
          </button>
        ))}
      </div>

      {renderStep()}

      {/* Navigation */}
      <div className="flex justify-between items-center mt-6">
        {currentStep > 0 ? (
          <button
            type="button"
            onClick={() => setCurrentStep((prev) => prev - 1)}
            className="px-4 py-2 border border-gray-500 text-white rounded-md"
          >
            {t("back")}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => navigate('/schemes')}
            className="px-4 py-2 border border-gray-500 text-white rounded-md"
          >
            {t("skip to Results")}
          </button>
        )}

        {currentStep < steps.length - 1 ? (
          <button
            type="button"
            onClick={() => setCurrentStep((prev) => prev + 1)}
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            {t("next→")} 
          </button>
        ) : (
          <button
            type={t("Submit →")}
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            {t("Submit →")}
          </button>
        )}
      </div>
    </form>
  );
};

export default EligibilityForm;
