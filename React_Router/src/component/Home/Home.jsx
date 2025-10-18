import React from 'react';

export default function Home() {
  return (
    <main className="p-6 md:p-12">
      <section aria-label="Hero section" className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Welcome to Our Website</h1>
        <p className="text-lg mb-8">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <button className="bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded-lg">Learn More</button>
      </section>
      <section aria-label="Features section" className="mb-12">
        <h2 className="text-3xl font-bold mb-4">Our Features</h2>
        <div className="flex flex-wrap justify-center -mx-4">
          <div className="w-full md:w-1/2 xl:w-1/3 p-4">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold mb-2">Feature 1</h3>
              <p className="text-gray-600">Lorem ipsum dolor sit amet.</p>
            </div>
          </div>
          <div className="w-full md:w-1/2 xl:w-1/3 p-4">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold mb-2">Feature 2</h3>
              <p className="text-gray-600">Lorem ipsum dolor sit amet.</p>
            </div>
          </div>
          <div className="w-full md:w-1/2 xl:w-1/3 p-4">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold mb-2">Feature 3</h3>
              <p className="text-gray-600">Lorem ipsum dolor sit amet.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}