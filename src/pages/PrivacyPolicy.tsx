import React from "react";

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white dark:from-gray-900 dark:to-gray-800 p-8">
      <h1 className="text-4xl font-bold text-center text-indigo-700 dark:text-indigo-300 mb-6">
        Privacy Policy
      </h1>
      <p className="max-w-3xl mx-auto text-gray-700 dark:text-gray-300 leading-relaxed text-lg text-center">
        Your privacy is important to us. NowEvents collects only the necessary information 
        for registration and event management. We do not share your personal data with third parties 
        without your consent.
      </p>
    </div>
  );
};

export default PrivacyPolicy;
