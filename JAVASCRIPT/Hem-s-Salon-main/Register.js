import { useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    navigate("/home");
  };

  return (
    <div className="register-box">
      <h1>Create Your Account</h1>
      <p>Join Hem’s Beauty Salon to explore premium beauty services</p>

      <form onSubmit={handleRegister}>
        <label>Full Name</label>
        <input type="text" placeholder="Enter your full name" required />

        <label>Email Address</label>
        <input type="email" placeholder="Enter your email" required />

        <label>Password</label>
        <input type="password" placeholder="Create a password" required />

        <label>Confirm Password</label>
        <input type="password" placeholder="Re-enter password" required />

        <label>Contact Number</label>
        <input type="tel" placeholder="Enter your mobile number" required />

        <label>Address</label>
        <input type="text" placeholder="Enter your address" required />

        <label>Preferred Service</label>
        <select required>
          <option value="">Select a service</option>
          <option>Bridal Makeup</option>
          <option>Hair Styling</option>
          <option>Facial & Skin Care</option>
          <option>Manicure & Pedicure</option>
          <option>Complete Makeover</option>
        </select>

        <label className="terms">
          <input type="checkbox" required /> I agree to the terms & conditions
        </label>

        <button type="submit">Register Now</button>
      </form>
    </div>
  );
}

export default Register;
