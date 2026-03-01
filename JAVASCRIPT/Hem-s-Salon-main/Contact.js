import "./Contact.css";

function Contact() {
  return (
    <div className="contact-container">
      <h1>Contact Us</h1>

      <form className="contact-form">
        <label>
          Name
          <input type="text" placeholder="Enter your name" required />
        </label>

        <label>
          Email
          <input type="email" placeholder="Enter your email" required />
        </label>

        <label>
          Mobile Number
          <input type="tel" placeholder="Enter your mobile number" required />
        </label>

        <label>
          Message
          <textarea placeholder="Write your message here..." rows="4"></textarea>
        </label>

        <button type="submit">Send Message</button>
      </form>

      <div className="contact-info">
        <h2>Our Contact Details</h2>
        <p><strong>Mobile:</strong> 9704212128</p>
        <p><strong>Email:</strong>hems.salon@gmailcom</p>
        <p>
          <strong>Address:</strong><br />
          NS.Peta (Near AutoStand,Basavaraja Junior Clg),<br />
          Punganur,<br />
          Chittoor Dist
        </p>
      </div>
    </div>
  );
}

export default Contact;
