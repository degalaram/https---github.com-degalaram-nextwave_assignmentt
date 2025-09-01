import React from "react";
import Navbar from "../components/Navbar";
import ProductGallery from "../components/ProductGallery";
import ProductDetails from "../components/ProductDetails";
import Footer from "../components/Footer";
import "./ProductPage.css";

export default function ProductPage() {
  return (
    <div className="product-page">
      <Navbar />
      <main className="content">
        <ProductGallery />
        <ProductDetails />
      </main>
      <Footer />
    </div>
  );
}
