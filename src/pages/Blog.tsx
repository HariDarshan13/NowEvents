import React from "react";

const Blog: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white dark:from-gray-900 dark:to-gray-800 p-8">
      <h1 className="text-4xl font-bold text-center text-indigo-700 dark:text-indigo-300 mb-6">
        Blog
      </h1>
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-white dark:bg-gray-700 p-6 rounded-2xl shadow hover:scale-105 transition">
          <h2 className="text-2xl font-semibold text-indigo-600 dark:text-indigo-300">
            Latest Tech Events in India
          </h2>
          <p className="text-gray-600 dark:text-gray-200 mt-2">
            Stay updated on upcoming technical events happening across colleges and industries.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-700 p-6 rounded-2xl shadow hover:scale-105 transition">
          <h2 className="text-2xl font-semibold text-indigo-600 dark:text-indigo-300">
            Tips for Organizing a Successful Event
          </h2>
          <p className="text-gray-600 dark:text-gray-200 mt-2">
            Learn best practices for event creation, participant management, and engagement.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Blog;
