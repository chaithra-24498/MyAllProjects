import { useNavigate } from "react-router-dom";
import "./Offers.css";

function Offers() {
  const navigate = useNavigate();

  const handleBooking = () => {
    navigate("/contact");
  };

  return (
    <div className="offers-container">
      <h1>Exclusive Salon Offers</h1>
      <p className="offers-subtitle">
        Grab these limited-time beauty deals and pamper yourself today
      </p>

      <div className="offers-grid">
        <div className="offer-card">
          <img
            src="https://www.bodycraft.co.in/hubfs/unnamed%20(17)-3.png"
            alt="Bridal Makeup"
          />
          <h2>Bridal Makeup</h2>
          <p className="discount">70% OFF</p>
          <p>Premium bridal makeup for your special day.</p>
          <button onClick={handleBooking}>Book Now</button>
        </div>

        <div className="offer-card">
          <img
            src="https://m.media-amazon.com/images/I/51MnDfDpmoL._AC_UF350,350_QL80_.jpg"
            alt="Hair Spa"
          />
          <h2>Hair Spa & Styling</h2>
          <p className="discount">50% OFF</p>
          <p>Repair and nourish your hair with expert care.</p>
          <button onClick={handleBooking}>Book Now</button>
        </div>

        <div className="offer-card">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR30gfSHG60jw5YsmnDNQQGifpA-8JFmciyNw&s"
            alt="Facial"
          />
          <h2>Facials & Skincare</h2>
          <p className="discount">40% OFF</p>
          <p>Advanced facials for glowing skin.</p>
          <button onClick={handleBooking}>Book Now</button>
        </div>

        <div className="offer-card">
          <img
            src="https://dermavue.com/wp-content/uploads/2023/12/Procedures-DermaVue-skin-clinic-best-dermatologist-in-kerala-expert-care-lasers-cosmetology-hair-transplant-_35-scaled.webp"
            alt="Makeover"
          />
          <h2>Hydra Facial</h2>
          <p className="discount">60% OFF</p>
          <p>A complete transformation tailored to you.</p>
          <button onClick={handleBooking}>Book Now</button>
        </div>
      </div>
    </div>
  );
}

export default Offers;
