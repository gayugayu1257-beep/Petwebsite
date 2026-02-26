import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./cart.css";

function Cart() {
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);
  const price = 1899;
  const shipping = 99;

  const subtotal = price * quantity;
  const total = subtotal + shipping;

  const increaseQty = () => setQuantity(quantity + 1);
  const decreaseQty = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const removeItem = () => {
    setQuantity(0);
  };

  return (
    <div className="cart-wrapper">

      {/* Breadcrumbs */}
      <div className="breadcrumbs">
        Home / Dog / Turkey, Chickpea & Sweet Potato | Small Breed 2Kg
      </div>

      <div className="cart-container">

        {/* LEFT SIDE */}
        <div className="cart-left">

          <p className="free-text">Your order qualifies for free shipping!</p>
          <div className="blue-line"></div>

          {/* Product Table */}
          {quantity > 0 && (
            <div className="cart-table">

              <div className="cart-header">
                <span>Remove</span>
                <span>Product</span>
                <span>Price</span>
                <span>Quantity</span>
                <span>Sub Total</span>
              </div>

              <div className="cart-row">
                <button className="remove-btn" onClick={removeItem}>X</button>

                <div className="product-info">
                  <img
                    src="/images/cart.png"
                    alt="product"
                  />
                  <p>Turkey, Chickpea & Sweet Potato Small Breed 2Kg</p>
                </div>

                <span>₹ {price}</span>

                <div className="qty-box">
                  <button onClick={decreaseQty}>-</button>
                  <span>{quantity}</span>
                  <button onClick={increaseQty}>+</button>
                </div>

                <span>₹ {subtotal}</span>
              </div>
            </div>
          )}

          {/* Coupon */}
          <div className="coupon-section">
            <input type="text" placeholder="Coupon code" />
            <button>Apply coupon</button>
          </div>

          {/* Green Cards */}
          <div className="green-cards">
            <div className="green-card">
              Free products <br /> dog food combo 5 kg, turkey
            </div>
            <div className="green-card">
              Free products <br /> dog food 2 kg turkey
            </div>
            <div className="green-card">
              Free products <br /> dog food 2 kg chicken
            </div>
          </div>

          {/* Bottom Icons */}
          <div className="info-icons">
            <div>
              <span>📞</span>
              <p>Have a question?<br />call us</p>
            </div>
            <div>
              <span>🔒</span>
              <p>Secure shopping<br />SSL protected</p>
            </div>
            <div>
              <span>🛡</span>
              <p>Privacy protection<br />Our priority</p>
            </div>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="cart-right">

          <h3>Card Totals</h3>

          <div className="summary-row">
            <span>Sub total</span>
            <span>₹ {subtotal}</span>
          </div>

          <div className="summary-row shipping">
            <div>
              <p>Shipping</p>
              <small>
                Shipping to Madhya Pradesh.
                <span className="change"> Change address</span>
              </small>
            </div>
            <span>Flat rate: ₹{shipping}.00</span>
          </div>

          <hr />

          <div className="summary-row total">
            <span>Total</span>
            <span>₹ {total}</span>
          </div>

          <p className="tax-text">
            Includes ₹126 CGST + ₹126 SGST
          </p>

          <button
            className="checkout-btn"
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </button>

          <h4 className="payment-title">Payment methods</h4>

          <div className="payment-icons">
            <img src="/images/gpay.png" alt="gpay" />
            <img src="/images/phonepe.png" alt="phonepe" />
            <img src="/images/mastercard.png" alt="mastercard" />
            <img src="/images/paypal.png" alt="paypal" />
            <img src="/images/visa.png" alt="visa" />
          </div>

          <div className="delivery-info">
            <p>
              <strong>Delivery information:</strong><br />
              Although we don’t think you’ll ever want one, we’ll gladly provide
              a refund if it’s requested within 14 days of purchase.
            </p>

            <p>
              <strong>14 Days Money Back Guarantee:</strong><br />
              If requested within 14 days of purchase.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Cart;