
import React from 'react';

export default function About() {
  return (
    <main className="p-6 md:p-12">
      <section aria-label="About us section" className="mb-12">
        <h1 className="text-4xl font-bold mb-4">About Us</h1>
        <p className="text-lg mb-8">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet nulla auctor, vestibulum magna sed, convallis ex.</p>
      </section>
      <section aria-label="Our mission section" className="mb-12">
        <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
        <p className="text-lg mb-8">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet nulla auctor, vestibulum magna sed, convallis ex.</p>
      </section>
      <section aria-label="Our team section" className="mb-12">
        <h2 className="text-3xl font-bold mb-4">Our Team</h2>
        <div className="flex flex-wrap justify-center -mx-4">
          <div className="w-full md:w-1/2 xl:w-1/3 p-4">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold mb-2">John Doe</h3>
              <p className="text-gray-600">Founder & CEO</p>
            </div>
          </div>
          <div className="w-full md:w-1/2 xl:w-1/3 p-4">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold mb-2">Jane Doe</h3>
              <p className="text-gray-600">Marketing Manager</p>
            </div>
          </div>
          <div className="w-full md:w-1/2 xl:w-1/3 p-4">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold mb-2">Bob Smith</h3>
              <p className="text-gray-600">Development Manager</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}