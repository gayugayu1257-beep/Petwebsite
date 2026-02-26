import { useNavigate } from "react-router-dom";
import {
  FaUserCircle,
  FaTruck,
  FaBoxOpen,
  FaComments,
  FaPhoneAlt,
  FaEnvelope
} from "react-icons/fa";

import { IoArrowForwardCircle } from "react-icons/io5";

import "./Contact.css";

const Contact = () => {

  const navigate = useNavigate();

  return (
    <div className="contact-container">

      {/* Breadcrumb */}

      <div className="breadcrumb">
        <span
          className="home-link"
          onClick={() => navigate("/")}
        >
          Home
        </span>

        <span className="slash"> / </span>

        <span>Contact</span>
      </div>


      <h1 className="title">Contact Us</h1>


      {/* HELP BOX */}

      <div className="help-box">

        <div className="help-left">

          <FaUserCircle className="help-icon"/>

          <div>
            <h4>Getting help is easy</h4>
            <p>Sign in to get help with recent orders</p>
          </div>

        </div>

        <button
          className="signin-btn"
          onClick={() => navigate("/login")}
        >
          Sign in
        </button>

      </div>


      {/* QUICK LINKS */}

      <h2 className="section-title">Quick Links</h2>

      <div className="quick-links">

        {/* CARD 1 */}

        <div className="quick-card">

          <div className="card-left">
            <FaTruck className="card-icon"/>

            <div>
              <h3>Track order</h3>
              <p>View the status of your order</p>
            </div>

          </div>

          <IoArrowForwardCircle className="arrow-icon"/>

        </div>


        {/* CARD 2 */}

        <div className="quick-card">

          <div className="card-left">
            <FaBoxOpen className="card-icon"/>

            <div>
              <h3>Return order</h3>
              <p>Return and view the items in your order</p>
            </div>

          </div>

          <IoArrowForwardCircle className="arrow-icon"/>

        </div>


        {/* CARD 3 */}

        <div className="quick-card">

          <div className="card-left">
            <FaComments className="card-icon"/>

            <div>
              <h3>Chat with vet</h3>
              <p>View the status of your order</p>
            </div>

          </div>

          <IoArrowForwardCircle className="arrow-icon"/>

        </div>

      </div>


      {/* BROWSE TOPICS */}

      <h2 className="section-title">Browse Topics</h2>

      <div className="topics">

        <div className="topic-card">
          Order related
          <IoArrowForwardCircle className="topic-arrow"/>
        </div>

        <div className="topic-card">
          Return & cancellations related
          <IoArrowForwardCircle className="topic-arrow"/>
        </div>

        <div className="topic-card">
          Payments & refund related
          <IoArrowForwardCircle className="topic-arrow"/>
        </div>

        <div className="topic-card">
          General enquiry
          <IoArrowForwardCircle className="topic-arrow"/>
        </div>

      </div>


      {/* CONTACT INFO */}

      <h2 className="section-title">Get in touch</h2>

      <p className="contact-desc">
        If you have any inquiries, feel free to contact us
      </p>

      <div className="contact-info">

        <div className="info-row">
          <FaPhoneAlt/>
          <span>Call to 1234567890</span>
        </div>

        <div className="info-row">
          <FaEnvelope/>
          <span>support@petpalooza.com</span>
        </div>

      </div>

    </div>
  );
};

export default Contact;