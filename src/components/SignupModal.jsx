import "./SignupModal.css";

export default function SignupModal({ onClose, onSuccess }) {

  const handleSubmit = (e) => {
    e.preventDefault();

    // fake success
    onSuccess();
  };

  return (
    <div className="modal-overlay">

      <div className="modal">

        <span className="close" onClick={onClose}>✖</span>

        <h2>Create Account</h2>

        <form onSubmit={handleSubmit}>
          <input placeholder="First Name" required />
          <input placeholder="Last Name" required />
          <input placeholder="Email" required />
          <input placeholder="Password" required type="password" />

          <button className="primary-btn">
            Create Account
          </button>
        </form>

      </div>

    </div>
  );
}