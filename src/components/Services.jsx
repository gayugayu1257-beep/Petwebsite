import {
  FaStethoscope,
  FaAllergies,
  FaDog,
  FaPaw,
  FaTooth,
  FaAssistiveListeningSystems,
  FaEye,
  FaAppleAlt,
} from "react-icons/fa";

import "./Services.css";

const services = [
  { icon: <FaStethoscope />, title: "General Checkup" },
  { icon: <FaAllergies />, title: "Skin issues" },
  { icon: <FaDog />, title: "Digestive issues" },
  { icon: <FaPaw />, title: "Paws & Limbs" },
  { icon: <FaTooth />, title: "Dental issues" },
  { icon: <FaAssistiveListeningSystems />, title: "Ear issues" },
  { icon: <FaEye />, title: "Eye issues" },
  { icon: <FaAppleAlt />, title: "Nutrition" },
];

const Services = () => {
  return (
    <div className="services">
      {services.map((item, index) => (
        <div className="service-card" key={index}>
          <div className="icon-circle">{item.icon}</div>
          <p>{item.title}</p>
        </div>
      ))}
    </div>
  );
};

export default Services;