
import React, { useEffect, useState } from "react";
import "./Reviews.css";

const API_URL = "http://127.0.0.1:5000/api";

export default function Reviews({ destination }) {
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [userName, setUserName] = useState("");
  const [reviews, setReviews] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const destinationName =
    typeof destination === "string"
      ? destination
      : destination?.name || "";

  useEffect(() => {
    if (!destinationName) return;

    async function loadReviews() {
      try {
        const response = await fetch(
          `${API_URL}/reviews/${encodeURIComponent(destinationName)}`
        );

        if (!response.ok) throw new Error("Could not load reviews");

        const data = await response.json();
        setReviews(Array.isArray(data) ? data : data.reviews || []);
      } catch (error) {
        console.error("Reviews loading error:", error);
      }
    }

    loadReviews();
  }, [destinationName]);

  async function submitReview(event) {
    event.preventDefault();

    if (!userName.trim() || !reviewText.trim()) {
      setMessage("Please enter your name and review.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          destination: destinationName,
          userName: userName.trim(),
          rating,
          comment: reviewText.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not submit review");
      }

      setReviews((previous) => [data, ...previous]);
      setReviewText("");
      setRating(5);
      setMessage("Thank you! Your review has been submitted.");
    } catch (error) {
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  if (!destinationName) return null;

  const averageRating = reviews.length
    ? (
        reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0) /
        reviews.length
      ).toFixed(1)
    : "0.0";

  return (
    <section className="reviews-section">
      <div className="reviews-heading">
        <p className="eyebrow">TRAVELLER EXPERIENCES</p>
        <h2>Ratings & Reviews</h2>
        <p>Share your experience and help other travellers.</p>
      </div>

      <div className="reviews-summary">
        <div className="reviews-average">{averageRating} / 5</div>
        <div>
          <div className="reviews-stars">
            {"★".repeat(Math.round(Number(averageRating)))}
            {"☆".repeat(5 - Math.round(Number(averageRating)))}
          </div>
          <p>Based on {reviews.length} review(s)</p>
        </div>
      </div>

      <form className="review-form" onSubmit={submitReview}>
        <label htmlFor="review-name">Your name</label>
        <input
          id="review-name"
          value={userName}
          onChange={(event) => setUserName(event.target.value)}
          placeholder="Enter your name"
          maxLength={60}
          required
        />

        <label>Your rating</label>
        <div className="rating-picker" aria-label="Choose a rating">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              className={star <= rating ? "rating-star active" : "rating-star"}
              onClick={() => setRating(star)}
              aria-label={`${star} star${star > 1 ? "s" : ""}`}
              aria-pressed={rating === star}
            >
              ★
            </button>
          ))}
        </div>

        <label htmlFor="review-text">Your review</label>
        <textarea
          id="review-text"
          value={reviewText}
          onChange={(event) => setReviewText(event.target.value)}
          placeholder={`How was your experience in ${destinationName}?`}
          rows={4}
          maxLength={1000}
          required
        />

        <button
          className="submit-review-btn"
          type="submit"
          disabled={loading}
        >
          {loading ? "Submitting..." : "Submit Review"}
        </button>

        {message && <p className="review-message">{message}</p>}
      </form>

      <div className="review-list">
        <h3>What travellers say</h3>

        {reviews.length === 0 ? (
          <p className="no-reviews">
            No reviews yet. Be the first to review this destination!
          </p>
        ) : (
          reviews.map((review, index) => (
            <article
              className="review-card"
              key={review._id || `${review.userName}-${index}`}
            >
              <div className="review-card-top">
                <strong>{review.userName}</strong>
                <span className="review-card-stars">
                  {"★".repeat(Number(review.rating) || 0)}
                  {"☆".repeat(5 - (Number(review.rating) || 0))}
                </span>
              </div>
              <p>{review.comment}</p>
              {review.createdAt && (
                <small>
                  {new Date(review.createdAt).toLocaleDateString()}
                </small>
              )}
            </article>
          ))
        )}
      </div>
    </section>
  );
}
