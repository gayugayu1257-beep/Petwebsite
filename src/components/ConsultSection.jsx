import "./ConsultSection.css";

const ConsultSection = () => {
  return (
    <section className="consult-wrapper">
      <div className="consult-card">
        <img
          src="/images/dog-woman.png"
          alt="Pet Care"
          className="consult-image"
        />
      </div>

      <div className="consult-green">
        <p>Get Stress-Free Pet Care from the comfort of your home</p>
        <button>Consult Now</button>
      </div>
    </section>
  );
};

export default ConsultSection;