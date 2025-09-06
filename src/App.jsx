import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SchemesPage from './components/SchemesPage';
import AllSchemes from './pages/AllSchemes';

import EligibilityForm from './components/EligibilityForm';
import EligibleSchemesPage from './components/EligibleSchemesPage';
import './i18n'; 
import AllStatesPage from './pages/AllStatesPage';
import Footer from './components/Footer'; // ✅ import Footer

import StateDetails from "./pages/StateDetails";
import StateSchemes from "./pages/StateSchemes";
import CentralSchemes from "./pages/CentralSchemes";
import StateList from "./pages/StateList";
import Schemes from './pages/schemes';
import CameraCapture from "./components/CameraCapture";

const App = () => {
  return (
    <div className="App min-h-screen flex flex-col">
      <Router>
        <div className="flex-grow">
        <Routes>
          <Route path="/" element={<SchemesPage />} />
          <Route path="/form" element={<EligibilityForm />} />
          <Route path="/eligible-schemes" element={<EligibleSchemesPage />}/>
         <Route path="/all-schemes" element={<AllSchemes />} />
            <Route path="/all-schemes/:stateName" element={<AllSchemes />} />

            <Route path="/all-states" element={<AllStatesPage />} />
            <Route path="/state/:stateName" element={<StateDetails />} />
            <Route path="/state-schemes/:stateName" element={<StateSchemes />} />
            <Route path="/" element={<StateList />} />
            <Route path="/central-schemes" element={<CentralSchemes />} />
            <Route path="/camera" element={<CameraCapture />} />

       
        </Routes>
         </div>

        <Footer />
      </Router>
    </div>
  );
};

export default App;
