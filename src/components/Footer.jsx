import "./Footer.css";
import { FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-grid">

        {/* Logo + Links */}
        <div className="footer-col">
          <h2 className="logo">🐾 PetPalooza</h2>
          <ul>
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Shop</li>
            <li>Blog</li>
            <li>FAQ</li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer-col">
          <h3>Categories</h3>
          <ul>
            <li>Dog</li>
            <li>Cat</li>
            <li>Fish</li>
            <li>Rats</li>
            <li>Rabbits</li>
            <li>Hamsters</li>
            <li>Guinea pigs</li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-col">
          <h3>Support</h3>
          <ul>
            <li>Privacy policy</li>
            <li>Refund & returns policy</li>
            <li>Shipping policy</li>
            <li>Terms & conditions</li>
          </ul>
        </div>

        {/* Social + Contact */}
        <div className="footer-col">
          <h3>Follow</h3>
          <div className="socials">
  <span className="fb"><FaFacebookF /></span>
  <span className="ig"><FaInstagram /></span>
  <span className="yt"><FaYoutube /></span>
  <span className="wa"><FaWhatsapp /></span>
</div>

          <h3 className="contact-title">Get in Touch</h3>
          <p>Call: +91-1234567890</p>
          <p>Email:support@petpalooza.com</p>
        </div>

        {/* Subscribe */}
        <div className="footer-col subscribe">
          <h3>For Subscribe,</h3>
          <input type="email" placeholder="Email" />
          <button>Subscribe Now</button>
        </div>

      </div>

    </footer>
  );
}