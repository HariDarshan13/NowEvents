import React from "react";

const HowItWorks: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white dark:from-gray-900 dark:to-gray-800 p-8">
      <h1 className="text-4xl font-bold text-center text-indigo-700 dark:text-indigo-300 mb-6">
        How It Works
      </h1>
      <p className="max-w-3xl mx-auto text-lg text-gray-700 dark:text-gray-300 text-center leading-relaxed">
        NowEvents makes discovering and managing events simple. Students can sign up, explore
        technical events, and register seamlessly. Organisations can post events, track
        participants, and engage with their audience directly.
      </p>
      <div className="grid md:grid-cols-3 gap-8 mt-12">
        <div className="bg-white dark:bg-gray-700 shadow-lg p-6 rounded-2xl hover:scale-105 transition">
          <h2 className="text-2xl font-semibold text-indigo-600 dark:text-indigo-300 mb-2">
            Step 1
          </h2>
          <p className="text-gray-600 dark:text-gray-200">Sign up as Student or Organisation.</p>
        </div>
        <div className="bg-white dark:bg-gray-700 shadow-lg p-6 rounded-2xl hover:scale-105 transition">
          <h2 className="text-2xl font-semibold text-indigo-600 dark:text-indigo-300 mb-2">
            Step 2
          </h2>
          <p className="text-gray-600 dark:text-gray-200">Explore or create exciting events.</p>
        </div>
        <div className="bg-white dark:bg-gray-700 shadow-lg p-6 rounded-2xl hover:scale-105 transition">
          <h2 className="text-2xl font-semibold text-indigo-600 dark:text-indigo-300 mb-2">
            Step 3
          </h2>
          <p className="text-gray-600 dark:text-gray-200">Register, connect, and grow!</p>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
