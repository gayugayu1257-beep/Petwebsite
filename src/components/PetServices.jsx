import "./PetServices.css";

const services = [
  {
    title: "Grooming",
    img: "/images/grooming.png",
    desc: "Summer Salon Special Bandana, toy & more plus 2X points",
  },
  {
    title: "Training",
    img: "/images/right.png",
    desc: "Any 6-wk. Training Class ONLY $129 (that's $21.50 a week)",
  },
  {
    title: "Petshotel",
    img: "/images/hotel.png",
    desc: "Stay 4 nights get the 5th night FREE",
  },
  {
    title: "Doggy Day Camp",
    img: "/images/daycare.png",
    desc: "New Camper Special SAVE 50% on 1st day of play",
  },
];

export default function PetServices() {
  return (
    <section className="petservices">

      <div className="ps-header">
        <h2>Pet Servicess</h2>
        <p>Treats Rewards members earn points on every service</p>
      </div>

      <div className="ps-grid">
        {services.map((item, index) => (
          <div className="ps-card" key={index}>

            <div className="ps-img">
              <img src={item.img} alt={item.title}/>
              <div className="ps-title">{item.title}</div>
            </div>

            <p className="ps-desc">{item.desc}</p>

          </div>
        ))}
      </div>

    </section>
  );
}