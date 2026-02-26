import "./About.css";

export default function About() {
  return (
    <div className="about">

      {/* breadcrumb */}
      <p className="breadcrumb">Home / About</p>

      {/* hero image */}
      <div className="about-hero">
        <img src="/images/about.png" alt="about" />

        <div className="mission-box">
          <h2>Our Mission</h2>
          <p>
            Every day with every connection, Petpalooza passionate associates
            help bring pet parents closer to their pets so they can live more fulfilled life
          </p>
        </div>
      </div>

      {/* green section */}
      <div className="about-info">
        <h3>ANYTHING for PETS®</h3>
        <p>
          We love pets, and we believe loving pets makes us better people. That's one of
          the many reasons we do Anything for Pets – because they will do anything for us.
          Anything for Pets is our commitment to pet parents. It's how we do business and
          who we are as pet lovers. As the leader in pet care, we make our decisions based
          on how we can bring pet parents closer to their pets. From dressing and matching
          costumes, to finding the perfect treats and toys, we innovate solutions and unique,
          must-have products to create more ways for pets to be a part of our everyday lives.
          Our trusted and skilled associates share the same passion for pets as the pet parents
          we serve, helping pet parents choose from our offering of the largest variety of pet
          products and services in one convenient place – in your neighborhood or the palm of
          your hand. With more than 1,660 locations in North America, we pride ourselves on our
          unrivaled variety of pet food, treats, toys, and apparel, as well as our services
          including training, grooming, boarding and more.
        </p>
      </div>

      {/* 3 Cards Section */}
      <div className="about-cards">
        <div className="card">
          <img src="/images/story.png" alt="Our story" />
          <button>Our story</button>
        </div>

        <div className="card">
          <img src="/images/media.png" alt="Media resources" />
          <button>Media resources</button>
        </div>

        <div className="card">
          <img src="/images/charity.png" alt="Charities" />
          <button>Charities</button>
        </div>
      </div>

      {/* NEW LIFE SECTION */}
      <div className="life-section">
        <div className="life-text">
          <h4>10 Reasons to Love #LifeAtPetSmart</h4>
          <p>
            Since 2020, we’ve committed over $250 million to increased wages and benefits to
            help ensure the health, safety, and well-being of associates. Our associates come
            to PetSmart because they love pets, and we want them to stay because they feel a
            deep sense of belonging and support in building a future for themselves here.
            Here are just ten reasons why #LifeAtPetSmart is so doggone great!
          </p>
        </div>

        <div className="life-image">
          <img src="/images/dog11.png" alt="life" />
        </div>
      </div>

    </div>
  );
}