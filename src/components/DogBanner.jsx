import { useEffect, useState } from "react";
import "./DogBanner.css";

export default function DogBanner() {
  const images = [
    "/images/screen3.png",
    "/images/screen2.png",
    "/images/screen1.png",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="banner-full">
      <img key={current} src={images[current]} alt="Dog Banner" />
    </div>
  );
}