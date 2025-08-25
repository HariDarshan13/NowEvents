import React from "react";

const ContactUs: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white dark:from-gray-900 dark:to-gray-800 p-8">
      <h1 className="text-4xl font-bold text-center text-indigo-700 dark:text-indigo-300 mb-6">
        Contact Us
      </h1>
      <form className="max-w-2xl mx-auto bg-white dark:bg-gray-700 p-8 shadow-lg rounded-2xl space-y-4">
        <input type="text" placeholder="Your Name" className="w-full p-3 rounded-lg border dark:bg-gray-800 dark:text-white" />
        <input type="email" placeholder="Your Email" className="w-full p-3 rounded-lg border dark:bg-gray-800 dark:text-white" />
        <textarea placeholder="Your Message" className="w-full p-3 rounded-lg border h-32 dark:bg-gray-800 dark:text-white"></textarea>
        <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg transition">
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactUs;
