
import axios from 'axios';
import { useEffect, useState } from 'react';
import { FiSearch } from "react-icons/fi";
import { FaStethoscope, FaWheelchair, FaBaby, FaBriefcaseMedical, FaUserShield, FaCity } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import FloatingChatbot from './FloatingChatbot';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslation } from 'react-i18next';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import schemesData from "../data/schemes.json";


const SchemesPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [schemes, setSchemes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filterCategory, setFilterCategory] = useState("all");


  const bannerImages = ["child.jpg", "doctor.jpg", "village.jpg", "hand.jpeg"];

  useEffect(() => {
    const mockData = [
      { id: 1, title: "Ayushman Bharat", category: "Central", state: "All" },
      { id: 2, title: "Pradhan Mantri Matru Vandana Yojana", category: "Central", state: "All" },
      { id: 3, title: "ICDS", category: "State", state: "Bihar" },
      { id: 4, title: "Health Card", category: "State", state: "Goa" },
      { id: 5, title: "Women's Welfare", category: "State", state: "Delhi" },
      { id: 6, title: "Rural Healthcare", category: "State", state: "Bihar" },
    ];
    setSchemes(mockData);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % bannerImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [bannerImages.length]);

  const handleStateClick = (state) => {
  // Navigate to the new route with the state name
  navigate(`/state-schemes/${encodeURIComponent(state)}`);
};

  const handleStateSchemesClick = () => {
    localStorage.setItem("selectedCategory", "State");
    navigate("/all-schemes");
  };

  const getStateWiseCounts = () => {
    const stateMap = {};
    schemes.forEach((scheme) => {
      if (!stateMap[scheme.state]) {
        stateMap[scheme.state] = { stateCount: 0, centralCount: 0 };
      }
      if (scheme.category === "State") stateMap[scheme.state].stateCount++;
      if (scheme.category === "Central") stateMap[scheme.state].centralCount++;
    });
    return stateMap;
  };

  const stateWiseData = getStateWiseCounts();

  return (
    <div className="bg-blue-950 flex flex-col">
      <header className="sticky top-0 z-50 flex flex-col md:flex-row items-center justify-between p-4 shadow-md bg-white gap-4">
        <h1 className="text-6xl font-bold text-blue-950">
          {t("रक्षा")}<span className="text-gray-800">{t("Neeti")}</span>
        </h1>
        <div className="relative w-full md:w-[500px]">
          <input
            type="text"
            placeholder={t("search_placeholder")}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border text-gray-800 border-gray-300 rounded-full px-6 py-3 shadow-sm pr-12"
          />
          <button className="absolute right-4 top-1/2 transform -translate-y-1/2 text-blue-600 text-xl">
            <FiSearch />
          </button>
        </div>
        <LanguageSwitcher />
      </header>

     {/* Banner with animated dots */}
      <div className="relative w-full h-[300px] md:h-[450px] lg:h-[550px] overflow-hidden bg-white">
        <img src={bannerImages[currentIndex]} alt="Banner" className="w-full h-full object-cover object-top" />
        <button onClick={() => setCurrentIndex((prev) => prev === 0 ? bannerImages.length - 1 : prev - 1)} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 z-20">←</button>
        <button onClick={() => setCurrentIndex((prev) => (prev + 1) % bannerImages.length)} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 z-20">→</button>

        {/* Animated Dots */}
        <div className="absolute bottom-4 w-full flex justify-center items-center gap-2 z-10">
          {bannerImages.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-green-400 scale-125' : 'bg-gray-300'
              }`}
            ></div>
          ))}
        </div>
        
        
      </div>
      

      <section className="text-white text-center py-12 px-6 bg-blue-900">
        <h2 className="text-sm uppercase tracking-widest">{t("#GOVERNMENTSCHEMES / #SCHEMESFORYOU")}</h2>
        <Link to="/form">
          <button className="bg-green-500 text-white py-2 px-6 rounded-full hover:bg-green-600 transition">
            {t("explore_schemes")}
          </button>
        </Link>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 text-lg font-semibold">
          <div onClick={() => {
            localStorage.removeItem("selectedState");
            localStorage.removeItem("selectedCategory");
            navigate("/all-schemes");
          }}  className="bg-blue-800 py-6 rounded-xl shadow text-white cursor-pointer">
            <p className="text-2xl font-bold">{schemes.length}</p>
            <p className="text-lg">{t("total_schemes")}</p>
          </div>

          <div onClick={() => {
            localStorage.setItem("selectedCategory", "Central");
            navigate("/all-schemes");
          }} className="bg-blue-800 py-6 rounded-xl shadow text-white cursor-pointer">
            580+ <br />{t("central_schemes")}
          </div>
          

          <div onClick={handleStateSchemesClick} className="bg-blue-800 py-6 rounded-xl shadow text-white cursor-pointer">
            {Object.keys(stateWiseData).length} <br /> {t("state_schemes")}
          </div>
          
        </div>
        
        
      </section>

       <section className="bg-gray-100 px-6 py-10">
         <h3 className="text-xl font-bold text-blue-900 mb-6">{t("search_results")}</h3>
       <div className="flex flex-wrap gap-4 mb-6">
  <button
    onClick={() => setFilterCategory("all")}
    className={`px-4 py-2 rounded-full text-sm font-semibold border transition ${
      filterCategory === "all" ? "bg-blue-800 text-white" : "bg-white text-blue-800 border-blue-800"
    }`}
  >
    {t("all_schemes")}
  </button>

  <button
    onClick={() => setFilterCategory("central")}
    className={`px-4 py-2 rounded-full text-sm font-semibold border transition ${
      filterCategory === "central" ? "bg-blue-800 text-white" : "bg-white text-blue-800 border-blue-800"
    }`}
  >
    {t("central")}
  </button>

  <button
    onClick={() => setFilterCategory("state")}
    className={`px-4 py-2 rounded-full text-sm font-semibold border transition ${
      filterCategory === "state" ? "bg-blue-800 text-white" : "bg-white text-blue-800 border-blue-800"
    }`}
  >
    {t("state")}
  </button>
</div>

{filterCategory === "state" && (
  <section>
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
      {Object.entries(stateWiseData)
        .slice(0, 8) // Show only top 8 states
        .map(([state, counts]) => (
          <div
            key={state}
            onClick={() => handleStateClick(state)}
            className="bg-blue-950 text-white p-4 rounded-lg shadow hover:scale-105 transition-transform cursor-pointer"
          >
            <h4 className="text-lg font-semibold mb-2">{state}</h4>
            <p className="text-green-400">{counts.stateCount} State</p>
            <p className="text-green-400">{counts.centralCount} Central</p>
          </div>
      ))}
    </div>

    {/* View More States Button */}
    <div className="text-center mt-6">
     <button
  onClick={() => {
    localStorage.setItem("allStateData", JSON.stringify(stateWiseData));
    navigate("/all-states");
  }}
  className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2 rounded-full transition"
>
  {t("View More States")}
</button>



    </div>
  </section>
)}


      </section>
      
      

<section className="bg-[#0e1839] text-white py-12 px-4 md:px-12">
  <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
    {t("Easy steps to apply for Government Schemes")}
  </h2>

  <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-x-8">
    {/* Step 1 */}
    <div className="flex flex-col items-center text-center bg-blue-900 p-6 rounded-xl w-full md:w-1/3 shadow-md">
      <div className="text-4xl mb-4">📝</div>
      <h3 className="text-green-400 text-lg font-semibold">{t("Enter Details")}</h3>
      <p className="text-sm mt-2 text-gray-300">
        {t("Start by entering your")} <strong>{t("basic details!")}</strong>
      </p>
    </div>

    <div className="hidden md:block text-3xl text-white">→</div>

    {/* Step 2 */}
    <div className="flex flex-col items-center text-center bg-blue-900 p-6 rounded-xl w-full md:w-1/3 shadow-md">
      <div className="text-4xl mb-4">🔍</div>
      <h3 className="text-green-400 text-lg font-semibold">{t("Search Schemes")}</h3>
      <p className="text-sm mt-2 text-gray-300">
        {t("Our engine will")} <strong>{t("find matching schemes")}</strong> {t("for you.")}
      </p>
    </div>

    <div className="hidden md:block text-3xl text-white">→</div>

    {/* Step 3 */}
    <div className="flex flex-col items-center text-center bg-blue-900 p-6 rounded-xl w-full md:w-1/3 shadow-md">
      <div className="text-4xl mb-4">✅</div>
      <h3 className="text-green-400 text-lg font-semibold">{t("Apply Easily")}</h3>
      <p className="text-sm mt-2 text-gray-300">
        {t("Follow simple steps to")} <strong>{t("apply and benefit")}</strong> {t("from schemes.")}
      </p>
    </div>
    
  </div>
  
</section>





 




      <section className="bg-gradient-to-blue to-gray-950 text-white px-8 py-16 flex flex-col lg:flex-row items-center justify-center gap-10">
        <div className="flex-1 flex justify-center">
         <DotLottieReact
  src="https://lottie.host/dc661425-341a-4583-85ef-14f522a5006c/Ye9JfyHxPa.lottie"
  loop
  autoplay
  style={{ width: '100%', maxWidth: '800px', margin: '0 auto' }}
/>

        </div>

        <div className="flex-1">
          <div class="absolute opacity-70 -bottom-10 -left-10 w-36 h-40 -z-10 bg repeat bg-shape-one"></div>
          <h3 className="text-3xl font-bold mb-8 leading-snug">
            Checkout our <br />
            <span className="text-green-400">knowledge base</span> for <br />
            some of your answers!
          </h3>
          <div className="space-y-4">
            {[{q: "What is myScheme?", a: "myScheme is a platform that helps citizens discover and apply for government schemes tailored to their eligibility."}, {q: "How myScheme will help common citizens?", a: "It simplifies the process of searching, understanding, and applying for various central and state government schemes."}, {q: "Can I apply for the schemes through myScheme?", a: "Yes, myScheme provides guidance and links to the official portals where you can apply for the schemes."}, {q: "How does myScheme work? How do I check for my eligibility through myScheme?", a: "myScheme collects basic information from users to filter and show eligible schemes. You can search manually or input your details for personalized suggestions."}, {q: "What all information about a particular scheme can I find on myScheme?", a: "You can find scheme objectives, eligibility criteria, benefits, required documents, and how to apply."}].map((faq, idx) => (
              <details key={idx} className="bg-white text-black rounded-lg p-4 shadow-md">
                <summary className="cursor-pointer font-semibold text-blue-900">{faq.q}</summary>
                <p className="mt-2 text-gray-700">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
     

      <FloatingChatbot />
    </div>
  );
};

export default SchemesPage;
