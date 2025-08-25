import React from "react";

const TermsOfService: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white dark:from-gray-900 dark:to-gray-800 p-8">
      <h1 className="text-4xl font-bold text-center text-indigo-700 dark:text-indigo-300 mb-6">
        Terms of Service
      </h1>
      <p className="max-w-3xl mx-auto text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
        By using NowEvents, you agree to comply with our terms and conditions. 
        You must provide accurate information and follow the guidelines for students and organizations. 
        Unauthorized use of the platform is prohibited.
      </p>
    </div>
  );
};

export default TermsOfService;
