import "./PromoStrip.css";

export default function PromoStrip() {
  return (
    <div className="promo">

      <div className="promo-text">
        Buy 1 blue wilderness dry dog foog,13-28lbs,
        <br />
        get 2 free wild cut Toppers*
      </div>

      <div className="promo-img">
        <img src="/images/food.png" alt="dog food" />
      </div>

      <button className="promo-btn">Shop Now</button>

    </div>
  );
}