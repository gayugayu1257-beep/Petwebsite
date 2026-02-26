import { useState } from "react";
import "./TopRated.css";

const products = [
  { name: "Product 1", price: "₹ 299", img: "/images/p1.png" },
  { name: "Product 2", price: "₹ 309", img: "/images/p2.png" },
  { name: "Product 3", price: "₹ 459", img: "/images/p3.png" },
  { name: "Product 4", price: "₹ 599", img: "/images/p4.png" },
  { name: "Product 5", price: "₹ 499", img: "/images/p5.png" },
  { name: "Product 6", price: "₹ 589", img: "/images/p6.png" },
];

export default function TopRated() {
  const [index, setIndex] = useState(0);

  const next = () => {
    if (index < products.length - 4) setIndex(index + 1);
  };

  const prev = () => {
    if (index > 0) setIndex(index - 1);
  };

  return (
    <div className="toprated-container">
      <h2 className="toprated-title">Top Rated Calming Products</h2>

      <div className="toprated-row">

        {/* Banner */}
        <div className="banner">
          <img src="/images/banner-dog-cat.png" alt="banner" />
          <h3>Stress-Free Summer</h3>
          <p>Keep your pup calm all season</p>
        </div>

        {/* Slider */}
        <div className="slider">

          <button className="arrow left" onClick={prev}>❮</button>

          <div className="viewport">
            <div
              className="track"
              style={{ transform: `translateX(-${index * 25}%)` }}
            >
              {products.map((item, i) => (
                <div className="product-card" key={i}>
                  <img src={item.img} alt={item.name} />
                  <p className="product-name">{item.name}</p>
                  <div className="stars">★★★★★</div>
                  <p className="price">{item.price}</p>
                </div>
              ))}
            </div>
          </div>

          <button className="arrow right" onClick={next}>❯</button>

        </div>
      </div>
    </div>
  );
}