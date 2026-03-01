import { Link } from "react-router-dom";
import "./Landing.css";

function Landing() {
  return (
    <div className="back">
      <header className="header">
        <div className="logo">
          <img
            src="https://static.vecteezy.com/system/resources/thumbnails/021/966/428/small/beauty-logo-for-woman-logo-can-be-used-for-beauty-salon-cosmetic-spa-premium-vector.jpg"
            alt="Hem's Beauty Salon Logo"
          />
          <div className="brand-text">
            <h1>Hem's Beauty Salon</h1>
            <p className="tagline">Where Beauty Meets Elegance</p>
          </div>
        </div>

        <div className="welcome">
          <h1>WELCOME</h1>
        </div>

        <div className="buttons">
          <Link to="/login">
            <button>Login</button>
          </Link>
          <Link to="/register">
            <button>Register</button>
          </Link>
        </div>
      </header>

      <section className="landing">
        <h1 className="main-title">Experience Luxury Beauty Care</h1>
        <p className="subtitle">
          Professional treatments, relaxing ambience, and personalized services
          designed to bring out your natural glow.
        </p>

        <img
          src="https://t3.ftcdn.net/jpg/15/33/71/76/360_F_1533717621_HrssesFkdAQYCHpFurlL9AcMIyClas8C.jpg"
          alt="Beauty Salon"
          className="hero-image"
          width={300}
          height={300}
        />

        <div className="info-section">
          <div className="info-card">
            <h3>Professional Care</h3>
            <p>
              Expert stylists and beauticians offering premium services with
              utmost care and hygiene.
            </p>
          </div>

          <div className="info-card">
            <h3>Relax & Rejuvenate</h3>
            <p>
              A calm and welcoming environment to help you unwind and feel
              confident.
            </p>
          </div>

          <div className="info-card">
            <h3>Premium Experience</h3>
            <p>
              Login or register to explore exclusive treatments and special
              offers.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Landing;
