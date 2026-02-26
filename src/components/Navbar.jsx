import "./Navbar.css";
import { FaSearch, FaUser, FaShoppingCart, FaBars } from "react-icons/fa";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="navbar">
      {/* TOP */}
      <div className="navbar-top">
        <div className="logo">🐾 PetPalooza</div>

        <div className="search-box">
          <FaSearch className="search-icon" />
          <input type="text" placeholder="Search for products" />
        </div>

        <div className="nav-right">
          <Link className="active" to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>

          <Link to="/login"><FaUser /> Log In</Link>

          <Link to="/cart" className="cart cart-link">
            <FaShoppingCart className="cart-icon" />
            <span className="cart-text">Cart</span>
            <span className="cart-count">1</span>
          </Link>

          <FaBars className="menu-icon" />
        </div>
      </div>

      {/* BOTTOM */}
      {/* BOTTOM */}
<div className="navbar-bottom">

  {/* DOG DROPDOWN */}
  <div className="nav-item dropdown">
    <Link to="/dog">Dog ▾</Link>

    <div className="dropdown-menu">
      <div className="dropdown-column">
        <h4>Dry & wet food</h4>
        <p>Dry Dog Food</p>
        <p>Wet Dog Food</p>
        <p>Veg Dog Food</p>
        <p>Grain Free Dog Food</p>
        <p>Human Grade Food</p>
        <p>Low Grain Dog Food</p>
        <p>Prescription Dog Food</p>
        <p>Puppy Food</p>
      </div>

      <div className="dropdown-column">
        <h4>Clothing</h4>
        <p>T-shirts</p>
        <p>Raincoat</p>
        <p>Sweaters</p>
        <p>Special Occasion Wear</p>
        <p>Hoodies & Sweatshirts</p>
        <p>Jackets</p>
        <p>Socks</p>
        <p>Dresses</p>
        <p>Shoes</p>
        <p>Bandana</p>
      </div>

      <div className="dropdown-column">
        <h4>Dog toys</h4>
        <p>Rope Toys</p>
        <p>Tough Chew Toys</p>
        <p>Chew Toys</p>
        <p>Plush Toys</p>
        <p>Interactive Toys</p>
        <p>Squeaky Toys</p>
        <p>Ball Toys</p>
        <p>Fetch Toys</p>
      </div>

      <div className="dropdown-column">
        <h4>Health care</h4>
        <p>Skin Care</p>
        <p>Eye Care</p>
        <p>Digestion And Immunity</p>
        <p>Hip And Joint Care</p>
        <p>Dental Care</p>
        <p>Calcium Supplements</p>
        <p>Ear Care</p>
        <p>Deworming</p>
        <p>Tick and Flea Solutions</p>
        <p>Antibiotics</p>
      </div>

      <div className="dropdown-column">
        <h4>Dog beds & mats</h4>
        <p>Dog Beds</p>
        <p>Dog Cushions</p>
        <p>Dog Blankets</p>
        <p>Dog Mats</p>
        <p>Wooden Furniture</p>
        <p>Dog Tents</p>
      </div>
    </div>
  </div>

  {/* CAT DROPDOWN */}
<div className="nav-item dropdown">
  <Link to="/cat">Cat ▾</Link>

  <div className="dropdown-menu">
    <div className="dropdown-column">
      <h4>Dry & wet food</h4>
      <p>Kitten Food</p>
      <p>Canned Cat Food</p>
      <p>Dry Cat Food</p>
      <p>Gravy Cat Food</p>
      <p>Prescription Cat Food</p>
      <p>Grain Free Cat Food</p>
    </div>

    <div className="dropdown-column">
      <h4>Treats</h4>
      <p>Creamy Cat Treats</p>
      <p>Natural Cat Treats</p>
    </div>

    <div className="dropdown-column">
      <h4>Cat toys</h4>
      <p>Interactive Toys</p>
      <p>Catnip</p>
      <p>Plush Toys</p>
    </div>

    <div className="dropdown-column">
      <h4>Grooming</h4>
      <p>Brushes & Combs</p>
      <p>Shampoos</p>
      <p>Paw & Nail Care</p>
    </div>

    <div className="dropdown-column">
      <h4>Cleaning</h4>
      <p>Wipes</p>
      <p>Litter Deodorizers</p>
    </div>
  </div>
</div>

  {/* SMALL PETS DROPDOWN */}
<div className="nav-item dropdown small-dropdown">
  <a href="#">Small pets ▾</a>

  <div className="dropdown-menu small-menu">
    <div className="dropdown-column">
      <h4>Small Pets</h4>
      <p>Hamsters</p>
      <p>Guinea pigs</p>
      <p>Rabbits</p>
      <p>Rats</p>
      <p>Fish</p>
    </div>
  </div>
</div>

  {/* PET SERVICE DROPDOWN */}
<div className="nav-item dropdown medium-dropdown">
  
  <Link to="/pethelp">Pet Service ▾</Link>

  <div className="dropdown-menu medium-menu">
    <div className="dropdown-column">
      <h4>Pet Services</h4>
      <p>Grooming Salon</p>
      <p>Training Classes</p>
      <p>Pet Hostel Boarding</p>
      <p>Doggie Day Camp</p>
      <p>Veterinary Care</p>
    </div>

    <div className="dropdown-column">
      <h4>Adoption</h4>
      <p>Pet Adoption</p>
      <p>Petpalooza Charities</p>
    </div>
  </div>
</div>

  {/* SHOP BY BRAND DROPDOWN */}
<div className="nav-item dropdown brand-dropdown">
  <a href="#">Shop by Brand ▾</a>

  <div className="dropdown-menu brand-menu">
    <div className="brand-grid">
      <img src="/images/ped.png" alt="Pedigree" />
      <img src="/images/roy.png" alt="Royal Canin" />
      <img src="/images/whis.png" alt="Whiskas" />
      <img src="/images/bru.png" alt="Brunos Wild" />
      <img src="/images/she.png" alt="Sheba" />
      <img src="/images/far.png" alt="Farmina" />

      <img src="/images/loz.png" alt="Lozalo" />
      <img src="/images/me-o.png" alt="Me-O" />
      <img src="/images/ori.png" alt="Orijen" />
      <img src="/images/top.png" alt="Top Tail" />
      <img src="/images/bell.png" alt="Bellotta" />
      <img src="/images/droo.png" alt="Drools" />
    </div>
  </div>
</div>

  <a href="#">Shop by Breed ▾</a>
  <Link to="/consult" className="highlight">
  Consult a Vet
</Link>
</div>
    </header>
  );
};

export default Navbar;