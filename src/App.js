// import React from "react";
// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import NestedCheckbox from "./components/NestedCheckbox";

// export default function App() {
//   return (
//     <div className="min-h-screen flex flex-col">

//       <Navbar />
//       <Hero />
//       <main className="flex-1 p-4 md:p-8">
//         <h2 className="text-xl font-bold mb-4">Categories</h2>
//         <NestedCheckbox />
//       </main>
//       <footer className="bg-gray-800 text-white text-center p-4">
//         © 2025 DataVinci Assignment Demo
//       </footer>
//     </div>
//   );
// }

import React from "react";
import { Routes, Route } from "react-router-dom";
import ProductPage from "./pages/ProductPage";
import CheckboxDemo from "./pages/CheckboxDemo";

function App() {
  return (
    <Routes>
      <Route path="/" element={<ProductPage />} />
      <Route path="/checkbox" element={<CheckboxDemo />} />
    </Routes>
  );
}

export default App;
