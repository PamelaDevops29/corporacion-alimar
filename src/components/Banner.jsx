import React, { useState, useEffect } from "react";

// 👇 Importa las imágenes igual que hiciste con el logo en Footer
import banner1 from "/img/banner1.jpg";
import banner2 from "/img/banner2.jpg";
import banner3 from "/img/banner3.jpg";
import banner4 from "/img/banner4.jpg";

const images = [banner1, banner2, banner3, banner4];

export default function Banner() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="banner">
      <img
        src={images[currentIndex]}
        alt="Banner Alimar"
        style={{ width: "100%", height: "auto" }}
      />
      <div className="banner-text">
        {/* Aquí puedes poner texto encima del banner */}
      </div>
    </div>
  );
}
