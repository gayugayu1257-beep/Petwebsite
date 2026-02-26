import "./Doctors.css";

const doctors = [
  {
    img: "/images/doc1.png",
    name: "Dr. Ashitha Suresh",
    desc: "Gynaecology & Obstetrics | 8+ Years",
    degree: "Veterinarian, MVSc PhD",
  },
  {
    img: "/images/doc2.png",
    name: "Dr. Rashmi S",
    desc: "Gynaecology & Obstetrics | 6+ Years",
    degree: "MVSc PhD",
  },
  {
    img: "/images/doc3.png",
    name: "Dr. Anu GS",
    desc: "General Medicine | 3+ Years",
    degree: "Associate Veterinarian, MVSc",
  },
];

const Doctors = () => {
  return (
    <section className="doctors-section">
      <h2>Access our expert vets from anywhere</h2>

      <div className="doctor-container">
        {doctors.map((doc, index) => (
          <div className="doctor-card" key={index}>
            <div className="doctor-img-wrapper">
              <img src={doc.img} alt={doc.name} />
            </div>
            <h3>{doc.name}</h3>
            <p>{doc.desc}</p>
            <span>{doc.degree}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Doctors;