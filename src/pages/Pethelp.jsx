import "./Pethelp.css";

import {
  FaCut,
  FaHotel,
  FaDog,
  FaGraduationCap,
  FaStethoscope,
  FaHeart,
  FaPaw,
} from "react-icons/fa";

const services = [
  { title: "Grooming", icon: <FaCut /> },
  { title: "Pet Hotel", icon: <FaHotel /> },
  { title: "Doggie Day Camp", icon: <FaDog /> },
  { title: "Training", icon: <FaGraduationCap /> },
  { title: "Veterinary Care", icon: <FaStethoscope /> },
  { title: "Adoption", icon: <FaHeart /> },
];

const PetServices = () => {
  return (
    <div className="pet-services-page">

      {/* ===== BANNER ===== */}
      <div className="banner">
        <img src="/images/pethelp1.png" alt="Left dog" />
        <img src="/images/petdogs.png" alt="Right dog" />

        <div className="logo-circle">
          <div className="paw-icons">
            <FaPaw />
            <FaPaw />
          </div>
          <span className="logo-text">PetPalooza</span>
        </div>
      </div>

      {/* ===== SERVICES ===== */}
      <div className="services-box">
        {services.map((item, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{item.icon}</div>
            <p>{item.title}</p>
          </div>
        ))}
      </div>

      {/* ===== PET SERVICES INFO ===== */}
      <div className="pet-services-info">
        <h2>Pet Services</h2>
        <p>
          Whether it's a pampered day, playdate, sleepover, training class or
          veterinary visit, we provide the best in pet services with highly
          trained, passionate associates. From our pet hotel & doggie day camp
          as an alternative to pet sitting, to our dog training and grooming as
          an alternative to DIY, our services are conveniently located inside
          most of our PetSmart stores.
        </p>
      </div>

      {/* ===== OFFERS SECTION ===== */}
      <div className="pet-offers">

        <div className="offer-box blue">
          <h3>Summer Special</h3>
          <p>
            Upgrade a salon visit or overnight stay with a strawberry ice cream
            spritz, $350+ in coupon savings & more
          </p>
          <button className="offer-btn white">Book Now</button>
        </div>

        <div className="offer-image">
          <img src="/images/banner-dog-cat.png" alt="Dog and Cat" />
        </div>

        <div className="offer-box green">
          <h3>Monthly specials</h3>
          <p>
            Check out deals, offers & events in grooming, boarding, day camp
            & training
          </p>
          <button className="offer-btn blue">Get Details</button>
        </div>

      </div>

      {/* ===== NEW 3 BOX OFFER SECTION (ADDED ONLY) ===== */}
      <div className="triple-offers">
        <div className="triple-card">
          <p>
            <strong>Yappy Hour</strong><br />
            $5 OFF on salon walk-in services<br />
            Monday Thru Friday
          </p>
          <button>Learn more</button>
        </div>

        <div className="triple-card">
          <p>
            <strong>ONLY $129 any 6-wk. Training Class</strong><br />
            (that’s $21.50 a class)<br />
            valid thru 7/6
          </p>
          <button>Enroll Now</button>
        </div>

        <div className="triple-card">
          <p>
            <strong>Traveling without your pet this summer?</strong><br />
            Suite upgrades and fun add-ons<br />
            make their stay even more special.
          </p>
          <button>Book Stay</button>
        </div>
      </div>

    </div>
  );
};

export default PetServices;