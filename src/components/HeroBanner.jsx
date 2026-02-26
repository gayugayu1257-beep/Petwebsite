import "./HeroBanner.css";

export default function HeroBanner() {
  return (
    <section className="hero">
      
      <div className="hero-left">
        <h2>Store - Door savings with Autoship.</h2>

        <p>
          SAVE 35% on first order plus stack limited-time deals
          on top Autoship-items, see terms
        </p>

        <button className="shop-btn">Shop & Save</button>
      </div>

      <div className="hero-right">
        <img src="/images/shopnow.png" alt="dog banner" />
      </div>

      <div className="discount-badge">
        <span><strong>Save</strong></span>
        <strong>35%</strong>
      </div>

    </section>
  );
}