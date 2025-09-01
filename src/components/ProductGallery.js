import React, { useState } from "react";
import "./ProductGallery.css";

export default function ProductGallery() {
  const images = [
    "https://ik.imagekit.io/uko16m2rv/StockCake-Delicious%20Biryani%20Dish_1743585567.jpg?updatedAt=1743585597526",
    "https://ik.imagekit.io/uko16m2rv/Screenshot_2023-07-17_222831.png?updatedAt=1689613134919",
    "https://ik.imagekit.io/uko16m2rv/Screenshot_2023-07-17_221744.png?updatedAt=1689612642909"
  ];

  const [mainImage, setMainImage] = useState(images[0]);

  return (
    <section className="gallery">
      {/* Main Image */}
      <img src={mainImage} alt="Manuka Honey" className="main-image" />

      {/* Thumbnails */}
      <div className="thumbnails">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Honey ${index + 1}`}
            onClick={() => setMainImage(img)}
          />
        ))}
      </div>
    </section>
  );
}
