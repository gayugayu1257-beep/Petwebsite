import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SignupModal from "../components/SignupModal";

export default function Login() {

  const [openModal, setOpenModal] = useState(false);
  const [success, setSuccess] = useState(false);

  const navigate = useNavigate();

  const handleSuccess = () => {
    setOpenModal(false);
    setSuccess(true);

    // auto redirect 3 sec
    setTimeout(()=>{
      navigate("/");
    },3000);
  };

  return (
    <div className="account-container">

      {/* Breadcrumb */}
      <p className="breadcrumb">
        <span onClick={()=>navigate("/")}>Home</span> / Log in
      </p>

      <h1 className="title">Account</h1>

      {/* SUCCESS MESSAGE */}
      {success && (
        <div className="success-box">
          Account created successfully! Redirecting to Home...
        </div>
      )}

      {/* GREEN HEADER */}
      <div className="account-header-full">
        <div className="account-header">
          <div>Returning customer</div>
          <div>New customer</div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="account-grid">

        {/* LEFT LOGIN */}
        <div className="login-left">

          <label>Email*</label>
          <input type="text" />

          <label>Password*</label>
          <input type="password" />

          <button className="login-btn">Log in</button>

          <p className="forgot">Forget your password?</p>

        </div>

        {/* DIVIDER */}
        <div className="divider">
          <span>Or</span>
        </div>

        {/* RIGHT REGISTER */}
        <div className="register-right">

          <p>
            Register with us for a faster checkout,<br/>
            to track the status of your order and more.
          </p>

          <button
            className="create-btn"
            onClick={()=>setOpenModal(true)}
          >
            Create an account
          </button>

        </div>

      </div>

      {openModal && (
        <SignupModal
          onClose={()=>setOpenModal(false)}
          onSuccess={handleSuccess}
        />
      )}

    </div>
  );
}