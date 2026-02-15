import React, { useState, useEffect } from "react";

const images = [
  "/img/banner1.jpg",
  "/img/banner2.jpg",
  "/img/banner3.jpg",
  "/img/banner4.jpg"
];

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
      <img src={images[currentIndex]} alt="Banner Alimar" />
      <div className="banner-text">
        
      </div>
    </div>
  );
}
