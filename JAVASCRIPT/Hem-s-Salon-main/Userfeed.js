import { useState } from "react";
import "./Userfeed.css";

function Userfeed() {
  const [name, setName] = useState("");
  const [feedback, setFeedback] = useState("");
  const [reviews, setReviews] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name && feedback) {
      setReviews([...reviews, { name, feedback }]);
      setName("");
      setFeedback("");
    }
  };

  return (
    <div className="feedback-container">
      <h1>User Feedback</h1>
      <p className="feedback-subtitle">
        We value your feedback. Please share your experience with us.
      </p>

      <form className="feedback-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <textarea
          placeholder="Write your feedback..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          required
        ></textarea>

        <button type="submit">Submit Feedback</button>
      </form>

      {reviews.length > 0 && (
        <div className="feedback-list">
          <h2>What Our Customers Say</h2>

          {reviews.map((review, index) => (
            <div className="feedback-card" key={index}>
              <h3>{review.name}</h3>
              <p>{review.feedback}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Userfeed;
