import { useNavigate } from "react-router-dom";
import "./OrderSuccess.css";

function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <div className="success-page">

      {/* Breadcrumb */}
      <div className="breadcrumbs">
        Home / Dog / Turkey, Chickpea & Sweet Potato | Small Breed 2Kg / cart / Checkout / Order Completion
      </div>

      <div className="success-card">
        <h2>Thank you for your purchase!</h2>

        <p className="success-text">
          Your order will be processed within 24 hours during working days.
          We will notify you by email once your order has been shipped.
        </p>

        <div className="billing-section">
          <h4>Billing address</h4>

          <div className="billing-row">
            <span>Name</span>
            <span>Priya</span>
          </div>

          <div className="billing-row">
            <span>Address</span>
            <span>23/56, east street, chennai 627800</span>
          </div>

          <div className="billing-row">
            <span>Phone</span>
            <span>1234567890</span>
          </div>

          <div className="billing-row">
            <span>Email</span>
            <span>name@gmail.com</span>
          </div>
        </div>

        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          Back
        </button>
      </div>
    </div>
  );
}

export default OrderSuccess;