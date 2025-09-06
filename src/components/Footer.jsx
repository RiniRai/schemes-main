// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-blue-950 text-white py-6 px-4 mt-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
        {/* Section 1 */}
        <div>
          <h2 className="font-bold text-lg mb-2">Quick Links</h2>
          <ul className="space-y-1 text-sm text-gray-300">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li><Link to="/all-schemes" className="hover:underline">All Schemes</Link></li>
            <li><Link to="/all-states" className="hover:underline">States</Link></li>
            <li><Link to="/form" className="hover:underline">Eligibility Form</Link></li>
          </ul>
        </div>

        {/* Section 2 */}
        <div>
          <h2 className="font-bold text-lg mb-2">Feedback</h2>
          <p className="text-sm text-gray-300">
            Found a bug or have a suggestion? Let us know!
          </p>
          <Link to="/feedback" className="mt-2 inline-block text-blue-400 hover:underline">Submit Feedback</Link>
        </div>

        {/* Section 3 */}
        <div className="text-sm text-gray-400">
          <p>© {new Date().getFullYear()} MySchemes. All rights reserved.</p>
          <p>Built with ❤️ by Rini.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
