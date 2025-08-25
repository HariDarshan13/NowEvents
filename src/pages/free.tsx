import React from "react";

const FAQ: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white dark:from-gray-900 dark:to-gray-800 p-8">
      <h1 className="text-4xl font-bold text-center text-indigo-700 dark:text-indigo-300 mb-6">
        Frequently Asked Questions
      </h1>
      <div className="max-w-3xl mx-auto space-y-4">
        <div className="bg-white dark:bg-gray-700 p-6 rounded-2xl shadow hover:scale-105 transition">
          <h2 className="text-xl font-semibold text-indigo-600 dark:text-indigo-300">
            How do I register for an event?
          </h2>
          <p className="text-gray-600 dark:text-gray-200 mt-2">
            Simply sign up as a student or organization and explore events to register.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-700 p-6 rounded-2xl shadow hover:scale-105 transition">
          <h2 className="text-xl font-semibold text-indigo-600 dark:text-indigo-300">
            Can organizations post multiple events?
          </h2>
          <p className="text-gray-600 dark:text-gray-200 mt-2">
            Yes, organizations can create and manage multiple events seamlessly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
