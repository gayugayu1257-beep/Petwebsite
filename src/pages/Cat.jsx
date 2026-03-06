import { useState } from "react";
import "./Cat.css";

const productsData = [
  { id: 1, title: "Catit Freeze-dried Cat Treats", price: 284, weight: "45g", image: "/images/p11.png" },
  { id: 2, title: "Nutrience Grain Free", price: 309, weight: "1kg", image: "/images/p12.png" },
  { id: 3, title: "Mega Cat Combo", price: 249, weight: "Pack", image: "/images/p13.png" },
  { id: 4, title: "Whiskas Chicken Gravy", price: 85, weight: "80g", image: "/images/p14.png" },
  { id: 5, title: "Sheba Maguro Wet Food", price: 110, weight: "35g", image: "/images/dog9.png" },
  { id: 6, title: "Catit Mini Fountain", price: 235, weight: "1 Unit", image: "/images/p16.png" },
  { id: 7, title: "Catit Groovy Fish", price: 230, weight: "1 Unit", image: "/images/p17.png" },
  { id: 8, title: "Me-O Tuna Dry Food", price: 170, weight: "400g", image: "/images/p18.png" },
  { id: 9, title: "Royal Canin Kitten", price: 495, weight: "2kg", image: "/images/p19.png" },
];

export default function CatPage() {

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [sortOption, setSortOption] = useState("default");

  // ✅ ADD TO CART FUNCTION
  const handleAddToCart = (product) => {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const index = cart.findIndex(item => item.id === product.id);

    if (index !== -1) {
      cart[index].qty += 1;
    } 
    else {
      cart.push({
        id: product.id,
        name: product.title,
        price: product.price,
        image: product.image,
        qty: 1
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    setSelectedProduct(product);
  };

  const closeModal = () => {
    setSelectedProduct(null);
  };

  // SORT PRODUCTS
  const sortedProducts = [...productsData].sort((a, b) => {

    if (sortOption === "low") {
      return a.price - b.price;
    }

    if (sortOption === "high") {
      return b.price - a.price;
    }

    if (sortOption === "newest") {
      return b.id - a.id;
    }

    return 0;
  });

  return (

    <div className="cat-wrapper">

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span>Home</span> / <span className="active">Cat</span>
      </div>

      {/* Header */}
      <div className="cat-header">

        <button className="filter-btn">☰ Filters</button>

        <h2 className="cat-title">Cat</h2>

        <select
          className="sort-dropdown"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="default">Sort by</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="newest">Newest</option>
        </select>

      </div>

      {/* Layout */}
      <div className="cat-container">

        {/* LEFT SIDEBAR */}
        <div className="left-sidebar">

          <h4 className="sidebar-heading">Top Deals</h4>

          <div className="sidebar-item">
            <img src="/images/about.png" alt="" />
            <h5>Stress- Free Summer</h5>
            <p>Keep your cat calm along all season</p>
          </div>

          <div className="sidebar-item">
            <img src="/images/deal2.png" alt="" />
            <h5>Toys</h5>
            <p>All types of toys are available</p>
          </div>

          <div className="sidebar-item">
            <img src="/images/story.png" alt="" />
            <h5>Dog & Cat</h5>
            <p>Taking them on a road trip</p>
          </div>

          <div className="sidebar-item">
            <img src="/images/deal4.png" alt="" />
            <h5>Training</h5>
            <p>All types of training are available</p>
          </div>

          <div className="sidebar-item">
            <img src="/images/deal5.png" alt="" />
            <h5>Natural Food</h5>
            <p>Make your dog more healthy</p>
          </div>

        </div>


        {/* RIGHT PRODUCTS */}
        <div className="right-products">

          <div className="product-grid">

            {sortedProducts.map((item) => (

              <div className="product-card" key={item.id}>

                <img src={item.image} alt={item.title} />

                <h4>{item.title}</h4>

                <p className="price">₹ {item.price}</p>

                <p className="weight">{item.weight}</p>

                <button
                  className="add-btn"
                  onClick={() => handleAddToCart(item)}
                >
                  Add to Cart
                </button>

              </div>

            ))}

          </div>

        </div>

      </div>

      {/* POPUP */}
      {selectedProduct && (

        <div className="modal-overlay">

          <div className="modal-box">

            <h3>{selectedProduct.title}</h3>

            <p><strong>Price:</strong> ₹ {selectedProduct.price}</p>

            <p><strong>Weight:</strong> {selectedProduct.weight}</p>

            <p className="success-msg">
              Successfully Added to Cart!
            </p>

            <button
              className="close-btn"
              onClick={closeModal}
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>
  );
}