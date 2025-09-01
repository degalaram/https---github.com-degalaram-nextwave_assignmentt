import React from "react";

export default function Hero() {
  return (
    <section className="bg-gray-100 text-center py-16 px-6 md:px-12">
      <h2 className="text-3xl md:text-5xl font-bold mb-4">
        Responsive Layout Demo
      </h2>
      <p className="text-gray-700 max-w-2xl mx-auto">
        This is a sample implementation of a responsive design (desktop & mobile)
        and nested checkbox component as per the assignment.
      </p>
      <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
        Get Started
      </button>
    </section>
  );
}
