import "./Consult.css";
import { FaUserCheck, FaRedoAlt, FaTruck } from "react-icons/fa";
import { Link } from "react-router-dom";

const Consult = () => {
  return (
    <section className="consult">
      <img src="/images/consult.png" alt="Consult Vet" className="consult-img" />

      <div className="consult-box">
        <h2>Instant and complete vet care</h2>
        <p>
          Wherever you are <br />
          At only ₹299, get end-to-end <br />
          support from our vets
        </p>

        <Link to="/Consultnow">
  <button>Consult Now</button>
</Link>
      </div>

      <div className="consult-bar">
        <div className="bar-item">
          <FaUserCheck />
          <span>Verified Doctors</span>
        </div>

        <div className="bar-item">
          <FaRedoAlt />
          <span>Free follow-up</span>
        </div>

        <div className="bar-item">
          <FaTruck />
          <span>Medicine delivery</span>
        </div>
      </div>
    </section>
  );
};

export default Consult;