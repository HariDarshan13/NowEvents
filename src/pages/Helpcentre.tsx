import React from "react";

const HelpCentre: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-indigo-50 dark:from-gray-900 dark:to-gray-800 p-8">
      <h1 className="text-4xl font-bold text-center text-indigo-700 dark:text-indigo-300 mb-8">
        Help Centre
      </h1>
      <p className="max-w-2xl mx-auto text-gray-700 dark:text-gray-300 text-center mb-12">
        Need assistance? You’ll find quick answers to common questions here.
      </p>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-700 p-6 shadow-lg rounded-2xl">
          <h2 className="text-xl font-semibold text-indigo-600 dark:text-indigo-300 mb-2">
            Student Support
          </h2>
          <p className="text-gray-600 dark:text-gray-200">Guides to register for events, manage your profile, and track registrations.</p>
        </div>
        <div className="bg-white dark:bg-gray-700 p-6 shadow-lg rounded-2xl">
          <h2 className="text-xl font-semibold text-indigo-600 dark:text-indigo-300 mb-2">
            Organisation Support
          </h2>
          <p className="text-gray-600 dark:text-gray-200">Learn how to post events, edit details, and manage participants effectively.</p>
        </div>
      </div>
    </div>
  );
};

export default HelpCentre;
