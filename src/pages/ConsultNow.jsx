import "./ConsultNow.css";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";

export default function ConsultDoctor() {

  const reviewRef = useRef(null);
  const [booked, setBooked] = useState(false);

  /* ---------------- COUPON STATES ---------------- */
  const originalPrice = 299;
  const [price, setPrice] = useState(originalPrice);
  const [coupon, setCoupon] = useState("");
  const [couponMsg, setCouponMsg] = useState("");
  const [applied, setApplied] = useState(false);

  const applyCoupon = () => {

    if (applied) {
      setCouponMsg("Coupon already applied");
      return;
    }

    const code = coupon.toLowerCase().trim();

    if (code === "pet50") {
      setPrice(originalPrice - 50);
      setCouponMsg("₹50 discount applied 🎉");
      setApplied(true);
    }
    else if (code === "vet100") {
      setPrice(originalPrice - 100);
      setCouponMsg("₹100 discount applied 🎉");
      setApplied(true);
    }
    else {
      setCouponMsg("Invalid coupon code");
    }
  };

  /* ---------------- REVIEW SCROLL ---------------- */
  const scrollReviews = () => {
    reviewRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  /* ---------------- BOOKING ---------------- */
  const bookNow = () => {
    setBooked(true);
    setTimeout(() => setBooked(false), 4000);
  };

  return (
    <div className="doctor-page">

      {/* BREADCRUMB */}
      <div className="breadcrumb">
        <Link to="/">Home</Link> / 
        <Link to="/consult"> Consult vet</Link> /
        <span> Consult doctor</span>
      </div>

      <div className="doctor-top">

        {/* LEFT */}
        <div className="doctor-left">

          <div className="steps-bar">
            <div>💳 Pay & book the consultant</div>
            <div>📹 Choose video or Teleconsultation</div>
            <div>🧾 Receive prescription after the call</div>
          </div>

          <img className="doctor-img" src="/images/consult.png" alt="vet"/>

        </div>

        {/* RIGHT */}
        <div className="doctor-right">

          <div className="title-row">
            <div>
              <h2>Services</h2>
              <p className="timing">Instant Consultation (10 AM to 7 PM)</p>
            </div>

            <div className="rating-box" onClick={scrollReviews}>
              ⭐⭐⭐⭐⭐ <span>5</span>
            </div>
          </div>

          {/* BOOK CARD */}
          <div className="price-card">
            <div className="tab">Book consultation</div>

            <div className="price">
              ₹{price} <span>MRP ₹499</span>
            </div>

            <div className="off">40% OFF</div>
            {applied && <div className="discount-tag">Coupon Applied</div>}
          </div>

          {/* COUPON APPLY (pet50 / vet100) */}
          <div className="coupon-box"> 
            
            <input
              type="text"
              placeholder="Enter coupon code"
              value={coupon}
              onChange={(e)=>setCoupon(e.target.value)}
              disabled={applied}
            />

            <button onClick={applyCoupon} disabled={applied}>
              Apply
            </button>
          </div>

          {couponMsg && (
            <div className={`coupon-msg ${applied ? "success" : "error"}`}>
              {couponMsg}
            </div>
          )}

          {/* DELIVERY */}
          <div className="delivery">
            <p>🚫 Currently, cash on delivery is not available</p>
            <p>🚚 Free delivery on orders above ₹599</p>
          </div>

          <button className="add-cart" onClick={bookNow}>
            Add to cart
          </button>

          {booked && (
            <div className="success-msg">
              Booked successful! Our team will contact you.
            </div>
          )}

        </div>
      </div>

      {/* REVIEWS */}
      <div className="reviews" ref={reviewRef}>
        <h3>Customer Reviews</h3>

        <div className="review-grid">
          {Array(6).fill(0).map((_,i)=>(
            <div className="review-card" key={i}>
              <div className="review-name">User {i+1}</div>
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>Very good service and friendly doctor consultation.</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}