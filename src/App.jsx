import React from "react";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 p-6">

      <div className="w-full max-w-xl rounded-3xl bg-white p-8 text-center shadow-xl">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-3xl shadow-md">
          ⚛️
        </div>

        <h1 className="mt-5 text-4xl font-bold text-purple-700">
          Welcome to React!
        </h1>

        <h2 className="mt-2 text-xl font-semibold text-pink-500">
          My First React Application
        </h2>

        <p className="mt-5 text-gray-600 leading-relaxed">
          This is a simple React application created using
          <span className="font-semibold text-purple-600"> JSX </span>
          and
          <span className="font-semibold text-blue-600">
            {" "}functional components.
          </span>
        </p>

        <p className="mt-3 text-gray-500">
          React makes it easy to build beautiful user interfaces.
        </p>

        <div className="mt-6 flex justify-center gap-2">
          <span className="h-2 w-2 rounded-full bg-pink-400"></span>
          <span className="h-2 w-2 rounded-full bg-purple-500"></span>
          <span className="h-2 w-2 rounded-full bg-blue-500"></span>
        </div>

      </div>

    </div>
  );
}

export default App;