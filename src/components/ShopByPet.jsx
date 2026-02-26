import { useRef, useState } from "react";
import "./ShopByPet.css";

const pets = [
  { name: "Dog", img: "/images/dog.png" },
  { name: "Cat", img: "/images/cat.png" },
  { name: "Hamsters", img: "/images/hamster.png" },
  { name: "Guinea pigs", img: "/images/guinea.png" },
  { name: "Fish", img: "/images/fish.png" },
  { name: "Rats", img: "/images/rat.png" },
  { name: "Rabbits", img: "/images/rabbit.png" },
];

export default function ShopByPet() {
  const sliderRef = useRef(null);
  const [index, setIndex] = useState(0);

  const scroll = (dir) => {
    const cardWidth = sliderRef.current.offsetWidth / 5;
    let newIndex = dir === "right" ? index + 1 : index - 1;

    if (newIndex < 0) newIndex = 0;
    if (newIndex > pets.length - 5) newIndex = pets.length - 5;

    sliderRef.current.scrollTo({
      left: newIndex * cardWidth,
      behavior: "smooth",
    });

    setIndex(newIndex);
  };

  return (
    <div className="shop-container">
      <h2>Shop by Pet</h2>

      <div className="slider-wrapper">
        {index > 0 && (
          <button className="arrow left" onClick={() => scroll("left")}>
            ❮
          </button>
        )}

        <div className="slider" ref={sliderRef}>
          {pets.map((pet, i) => (
            <div className="card" key={i}>
              <div className="image-box">
                <img src={pet.img} alt={pet.name} />
              </div>
              <p>{pet.name}</p>
            </div>
          ))}
        </div>

        {index < pets.length - 5 && (
          <button className="arrow right" onClick={() => scroll("right")}>
            ❯
          </button>
        )}
      </div>
    </div>
  );
}